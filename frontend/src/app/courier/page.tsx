'use client';

import {useEffect} from "react";

export default function CourierPage() {
    useEffect(() => {
        const sendLocation = () => {
            navigator.geolocation.getCurrentPosition((pos) => {
                fetch('http://localhost:3001/location', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        lat: pos.coords.latitude,
                        lng: pos.coords.longitude,
                    }),
                })
            })
        }
        const id = setInterval(sendLocation, 5000);
        return () => clearInterval(id);
    }, []);
    
    return (
        <div>
            <h1>Courier</h1>
            <div>
                Send your location...
            </div>
        </div>
    )
}