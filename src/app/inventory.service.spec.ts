import { TestBed } from '@angular/core/testing';
import { InventoryService } from './inventory.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Vehicle } from './vehicle';

describe('InventoryService', () => {
  let service: InventoryService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        InventoryService, // The service you want to test
        provideHttpClient(), // Provides HttpClient
      ]
    });
    service = TestBed.inject(InventoryService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('can get service info', () => {
    // call the getServiceInfo method
    const serviceInfo = service.getServiceInfo();

    // check if response is truthy
    expect(serviceInfo).toBeTruthy();

    // check if response has the expected value
    expect(serviceInfo).toBe('InventoryService@1.0.0');
  });
  
  it('call to addVehicle() works', () => {
    // create an instance of Vehicle
    const newVehicle = new Vehicle(
      "V1000", 2019, "BMW", "330i", 25000, 34000, false, []
    );

    // create a mock response for the addVehicle method
    // This is the expected response from the mock server when a vehicle is added
    const mockResponse = { message: 'Vehicle added successfully', id: 1 }; //Example mock response

    // call the service's addVehicle method and wait for the response
    service.addVehicle(newVehicle).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    // set up a request that intercepts the HTTP call for the expected URL
    const req = httpTestingController.expectOne('http://localhost:3000/vehicle');

    // when the request is intercepted, check the expected method and body
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newVehicle);

    // supply a mock response to the earlier addVehicle call's subscription
    req.flush(mockResponse);

  });

});
