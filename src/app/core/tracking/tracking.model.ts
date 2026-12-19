export type TrackingEventType = 'visit' | 'section_view' | 'cv_download' | 'contact_click';

/** Document écrit dans la collection Firestore « events ». */
export interface TrackingEvent {
  type: TrackingEventType;
  source: string;
  sessionId: string;
  device: 'mobile' | 'desktop';
  location?: string;
  section?: string;
}
