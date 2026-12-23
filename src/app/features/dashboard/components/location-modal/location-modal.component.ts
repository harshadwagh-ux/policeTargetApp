import { LeafletDirective, LeafletLayersDirective } from '@bluehalo/ngx-leaflet';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ButtonModule } from '@openng/optimus-ui/button';
import { DialogModule } from '@openng/optimus-ui/dialog';
import * as L from 'leaflet';
import { Subject } from '../../../../models/subject.model';
import { CoordinatePipe } from '../../../../shared/pipes/coordinate.pipe';

@Component({
  selector: 'app-location-modal',
  standalone: true,
  imports: [ButtonModule, DialogModule, LeafletDirective, LeafletLayersDirective, CoordinatePipe],
  styleUrl: '../../dashboard.component.scss',
  templateUrl: './location-modal.component.html',
})
export class LocationModalComponent implements OnChanges {
  @Input() subject: Subject | null = null;
  @Output() close = new EventEmitter<void>();
  @ViewChild(LeafletDirective) private mapDirective?: LeafletDirective;

  mapOptions: L.MapOptions = {
    layers: [this.createTileLayer()],
    zoom: 13,
    center: L.latLng(19.076, 72.8777),
    scrollWheelZoom: false,
  };
  mapLayers: L.Layer[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['subject'] && this.subject) {
      const bounds = L.latLngBounds(
        this.subject.travelHistory.map((point) => [point.latitude, point.longitude]),
      );
      this.mapOptions = {
        ...this.mapOptions,
        center: bounds.getCenter(),
        zoom: 11,
      };
      this.mapLayers = this.createLocationLayers(this.subject);
    }
  }

  refreshMap(): void {
    setTimeout(() => this.mapDirective?.map.invalidateSize(), 0);
  }

  private createTileLayer(): L.TileLayer {
    return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    });
  }

  private createLocationLayers(subject: Subject): L.Layer[] {
    const points = subject.travelHistory.map((point) => L.latLng(point.latitude, point.longitude));
    const route = L.polyline(points, { color: 'var(--app-danger)', opacity: 0.9, weight: 4 });
    const markers = subject.travelHistory.map((point) => {
      const current = point.status === 'current';
      const marker = L.circleMarker([point.latitude, point.longitude], {
        radius: current ? 9 : 7,
        color: 'var(--p-surface-0)',
        weight: 2,
        fillColor: current ? 'var(--app-danger)' : 'var(--app-info)',
        fillOpacity: 1,
      });
      const popup = document.createElement('div');
      popup.textContent = `${point.name} · ${point.time}\n${point.address}\n${point.latitude}, ${point.longitude}`;
      return marker.bindPopup(popup);
    });

    return [route, ...markers];
  }
}
