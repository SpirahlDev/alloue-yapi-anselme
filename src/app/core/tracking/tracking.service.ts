import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TrackingEvent, TrackingEventType } from './tracking.model';

const SESSION_KEY = 'tracking-session-id';
const VISIT_SENT_KEY = 'tracking-visit-sent';
const LEGACY_KEYS = ['tracking-consent', 'tracking-visitor-id'];
const SOURCE_PARAMS = ['src', 'ref', 'utm_source'];
const MAX_SOURCE_LENGTH = 40;
const BOT_PATTERN = /bot|crawl|spider|headless|lighthouse|preview/i;

type FirestoreModule = typeof import('firebase/firestore');
type FirestoreClient = { db: import('firebase/firestore').Firestore; fs: FirestoreModule };

/**
 * Compte les visites, les sections lues et les clics sur le CV ou les contacts, par origine.
 * Un identifiant aléatoire propre à l'onglet relie les actions d'une même visite. Il disparaît à la
 * fermeture de l'onglet : rien n'est gardé d'une visite à l'autre, ni adresse IP, ni empreinte.
 * Le suivi ne doit jamais casser le site : toute erreur est ignorée.
 */
@Injectable({ providedIn: 'root' })
export class TrackingService {
  readonly isAvailable = this.shouldTrack();

  private readonly source = this.resolveSource();
  private readonly seenSections = new Set<string>();
  private firestorePromise?: Promise<FirestoreClient | null>;
  private sectionObserver?: IntersectionObserver;

  /** À appeler une fois au démarrage de l'application. */
  start(): void {
    if (!this.isAvailable) return;

    this.removeLegacyKeys();
    this.sendVisit();
  }

  track(type: TrackingEventType, location?: string): void {
    if (!this.isAvailable) return;
    this.send({ type, location });
  }

  /** Observe les titres de section : un événement par section et par visite. */
  observeSections(anchors: string[]): void {
    if (!this.isAvailable || typeof IntersectionObserver === 'undefined') return;

    this.sectionObserver?.disconnect();
    this.sectionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const anchor = entry.target.id;
        if (!entry.isIntersecting || this.seenSections.has(anchor)) continue;
        this.seenSections.add(anchor);
        this.send({ type: 'section_view', section: anchor });
      }
    }, { rootMargin: '0px 0px -40% 0px' });

    setTimeout(() => {
      for (const anchor of anchors) {
        const element = document.getElementById(anchor);
        if (element) this.sectionObserver?.observe(element);
      }
    });
  }

  private sendVisit(): void {
    // Une visite par onglet : un rechargement ne la recompte pas. En développement, chaque chargement est envoyé pour faciliter les tests.
    if (environment.production && this.safeGet(sessionStorage, VISIT_SENT_KEY) === '1') return;
    this.safeSet(sessionStorage, VISIT_SENT_KEY, '1');

    this.send({ type: 'visit' });
  }

  private send(partial: { type: TrackingEventType; location?: string; section?: string }): void {
    const event: TrackingEvent = {
      type: partial.type,
      source: this.source,
      sessionId: this.getSessionId(),
      device: window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop',
    };
    if (partial.location) event.location = partial.location.slice(0, 20);
    if (partial.section) event.section = partial.section.slice(0, 30);

    void this.write(event);
  }

  private async write(event: TrackingEvent): Promise<void> {
    if (!environment.production) console.debug('[tracking]', event);

    try {
      const firestore = await this.getFirestore();
      if (!firestore) return;

      const { db, fs } = firestore;
      await fs.addDoc(fs.collection(db, 'events'), { ...event, ts: fs.serverTimestamp() });
      if (!environment.production) console.debug('[tracking] enregistré par Firestore', event.type);
    } catch (error) {
      // Le suivi est facultatif : en production, une erreur réseau ou de règles ne doit rien afficher
      if (!environment.production) console.warn('[tracking] refusé ou en échec', error);
    }
  }

  /** Charge Firebase à la demande, pour ne rien ajouter au chargement initial. */
  private getFirestore() {
    this.firestorePromise ??= (async () => {
      try {
        const config = environment.tracking;
        const [{ initializeApp }, firestore] = await Promise.all([
          import('firebase/app'),
          import('firebase/firestore'),
        ]);
        const app = initializeApp(config.firebase);

        if (config.appCheckSiteKey) {
          const { initializeAppCheck, ReCaptchaV3Provider } = await import('firebase/app-check');
          initializeAppCheck(app, {
            provider: new ReCaptchaV3Provider(config.appCheckSiteKey),
            isTokenAutoRefreshEnabled: true,
          });
        }

        return { db: firestore.getFirestore(app), fs: firestore };
      } catch {
        return null;
      }
    })();
    return this.firestorePromise;
  }

  private shouldTrack(): boolean {
    const config = environment.tracking;
    if (!config.enabled || !config.firebase.projectId || !config.firebase.apiKey) return false;
    if (!environment.production && !config.enabledInDev) return false;
    if (typeof navigator === 'undefined') return false;
    if (navigator.webdriver || BOT_PATTERN.test(navigator.userAgent)) return false;

    // « Ne pas me suivre » et Global Privacy Control sont respectés
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return false;
    return true;
  }

  /** Origine du visiteur : paramètre d'adresse, sinon site de provenance, sinon « direct ». Gardée en mémoire. */
  private resolveSource(): string {
    if (typeof window === 'undefined') return 'direct';

    const params = new URLSearchParams(window.location.search);
    for (const key of SOURCE_PARAMS) {
      const value = params.get(key);
      if (value) return this.cleanSource(value);
    }

    try {
      const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
      if (host && host !== window.location.hostname) return this.cleanSource(host);
    } catch {
      // Adresse de provenance illisible
    }
    return 'direct';
  }

  private cleanSource(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, MAX_SOURCE_LENGTH) || 'direct';
  }

  private getSessionId(): string {
    let id = this.safeGet(sessionStorage, SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      this.safeSet(sessionStorage, SESSION_KEY, id);
    }
    return id;
  }

  /** Efface ce que les anciennes versions du suivi avaient enregistré sur l'appareil. */
  private removeLegacyKeys(): void {
    try {
      for (const key of LEGACY_KEYS) localStorage.removeItem(key);
    } catch {
      // Stockage indisponible : rien à effacer
    }
  }

  private safeGet(storage: Storage, key: string): string | null {
    try {
      return storage.getItem(key);
    } catch {
      return null;
    }
  }

  private safeSet(storage: Storage, key: string, value: string): void {
    try {
      storage.setItem(key, value);
    } catch {
      // Navigation privée ou stockage plein : on continue sans mémoriser
    }
  }
}
