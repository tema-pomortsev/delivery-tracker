import {Body, Controller, Get, Post} from "@nestjs/common";
import {LocationService} from "./location.service";
import {LocationGateway} from "./location.gateway";

@Controller('location')
export class LocationController {
    constructor(
        private readonly locationService: LocationService,
        private readonly gateway: LocationGateway
        ) {}
    
    @Post()
    updateLocation(@Body() location: { lat: number; lan: number}) {
        const updated = this.locationService.updateLocation(location);
        this.gateway.broadcastLocation();
        return updated;
    }
    
    @Get()
    getLocation() {
        return this.locationService.getLocation();
    }
}