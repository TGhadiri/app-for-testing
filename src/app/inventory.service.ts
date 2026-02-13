import { Injectable, inject } from '@angular/core';
import { Vehicle } from './vehicle';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private httpClient = inject(HttpClient);

  private baseURL = "http://localhost:3000/vehicle";

  constructor() { }

  getServiceInfo(): string {
    return "InventoryService@1.0.0";
  }

  getInventory(): Observable<Vehicle[]> {
      return this.httpClient.get<Vehicle[]>(`${this.baseURL}`)
  }

  public addVehicle(v:Vehicle): Observable<any> {
      return this.httpClient.post(`${this.baseURL}`, v)
  }
  public updateVehicle(_vin_:string, _v_:Vehicle): Observable<any> {
      return this.httpClient.put(`${this.baseURL}/${_vin_}`, _v_)
  }
  public deleteVehicle(_v_:Vehicle): Observable<any> {
      return this.httpClient.delete(
      `${this.baseURL}/${_v_.VIN}`)
  }

}
