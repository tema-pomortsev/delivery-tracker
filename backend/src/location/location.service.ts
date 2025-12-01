import { Injectable } from '@nestjs/common';

@Injectable()
export class LocationService {
    private courierLocation: { lat: number; lan: number} | null = null;
    
    updateLocation(location: { lat: number; lan: number}) {
        this.courierLocation = location;
        return this.courierLocation;
    }
    
    
    getLocation() {
        return this.courierLocation
    }
}
