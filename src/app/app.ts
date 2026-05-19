import { Component } from '@angular/core';
import { GoogleMap, MapAdvancedMarker } from '@angular/google-maps';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GoogleMap, MapAdvancedMarker, NzButtonModule, DecimalPipe],
  templateUrl: './app.html',
})
export class App {
  center: google.maps.LatLngLiteral = { lat: 17.0669, lng: -96.7203 };
  zoom = 13;
  markerPosition: google.maps.LatLngLiteral | null = null;
  coordsSeleccionadas: google.maps.LatLngLiteral | null = null;

  onMapClick(event: google.maps.MapMouseEvent): void {
    const coords = event.latLng?.toJSON();
    if (!coords) return;

    this.markerPosition = coords;
    this.coordsSeleccionadas = coords;
  }

  guardar(): void {
    console.log('Coordenadas guardadas:', this.coordsSeleccionadas);
    // aquí irá el http.post() cuando tengas el backend
    this.coordsSeleccionadas = null;
  }

  cancelar(): void {
    this.markerPosition = null;
    this.coordsSeleccionadas = null;
  }
}