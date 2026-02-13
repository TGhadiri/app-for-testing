import { Component, inject, OnInit } from '@angular/core';
import { Vehicle } from '../vehicle';
import { VehicleFormReactiveComponent } from '../vehicle-form-reactive/vehicle-form-reactive.component';
import { PhotoGalleryComponent } from '../photo-gallery/photo-gallery.component';
import { InventoryService } from '../inventory.service';
import { DecimalPipe, CurrencyPipe } from '@angular/common';
import '@angular/common/locales/global/fr';

@Component({
  selector: 'app-dealer-inventory',
  standalone: true,
  imports: [PhotoGalleryComponent, VehicleFormReactiveComponent, DecimalPipe, CurrencyPipe],
  templateUrl: './dealer-inventory.component.html',
  styleUrl: './dealer-inventory.component.css'
})
export class DealerInventoryComponent implements OnInit {

  vehicleToEdit?: Vehicle | null = null;

  inventorySvc: InventoryService = inject(InventoryService);

  ngOnInit(): void {
    this.inventorySvc.getInventory().subscribe(
      list => this.inventory = list
    )
  }

  addVehicle(v: Vehicle) {
    this.inventorySvc.addVehicle(v).subscribe(() => {
      this.inventory.push(v)
    })
  }

  deleteVehicle(car: Vehicle) {
    this.inventorySvc.deleteVehicle(car).subscribe(() => {
      //Update local copy of the list
      this.inventory = this.inventory.filter(v => v.VIN !== car.VIN)

    })
  }

  commitEdit(v: Vehicle) {
    this.inventorySvc.updateVehicle(this.vehicleToEdit!.VIN, v)
      .subscribe(() => {
        Object.assign(this.vehicleToEdit!, v)
        this.vehicleToEdit = undefined
      })
  }

  handlePhotoNavigation(_photoIndex_: number, car: Vehicle) {
    if (_photoIndex_ == car.photos.length - 1) {
      alert("Come visit us in our showroom!")
    }
  }
  beginEditing(v: Vehicle) {
    this.vehicleToEdit = v
  }



  inventory: Vehicle[] = [];

}
