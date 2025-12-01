'use client'

import MapPage from './Map'
import { useState, useEffect } from 'react'
import {io} from "socket.io-client";

export default function TrackPage() {
    const [position, setPosition] = useState<[number, number]>([51.505, -0.09])
    
    useEffect(() => {
        const socket = io('localhost:3001');
        
        socket.on('location', (coords) => {
            if (!coords) return;
            setPosition([coords.lat, coords.lng])
        });
        
        return () => {
            socket.disconnect();
        }
    }, [])
    
    return <MapPage position={position} />
}
