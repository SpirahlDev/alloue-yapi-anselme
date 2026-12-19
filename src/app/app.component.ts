import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TrackingService } from './core/tracking/tracking.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'anselme-alloue';

  constructor() {
    inject(TrackingService).start();
  }
}
