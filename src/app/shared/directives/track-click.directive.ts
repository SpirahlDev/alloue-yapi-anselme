import { Directive, HostListener, inject, input } from '@angular/core';
import { TrackingService } from '../../core/tracking/tracking.service';
import { TrackingEventType } from '../../core/tracking/tracking.model';

/** Compte un clic : `<a appTrackClick="cv_download" trackLocation="hero">`. */
@Directive({ selector: '[appTrackClick]' })
export class TrackClickDirective {
  readonly appTrackClick = input.required<TrackingEventType>();
  readonly trackLocation = input<string>();

  private readonly tracking = inject(TrackingService);

  @HostListener('click')
  onClick(): void {
    this.tracking.track(this.appTrackClick(), this.trackLocation());
  }
}
