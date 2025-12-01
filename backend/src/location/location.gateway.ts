import {WebSocketGateway, WebSocketServer} from '@nestjs/websockets';
import { LocationService } from './location.service';
import {Body, Get, Post} from "@nestjs/common";
import {Server} from "socket.io";

@WebSocketGateway({
    cors: {
        origin: "*",
    }
})
export class LocationGateway {
    @WebSocketServer()
    server: Server;
    
    constructor(private readonly locationService: LocationService) {
    }
    
    broadcastLocation() {
        this.server.emit('location', this.locationService.getLocation());
    }
}
