'use client';

import Map from "@/shared/ui/map/Map";
import styles from '@/shared/styles/Home.module.scss';

interface MapProps {
    position: [number, number]
}
import L from 'leaflet'

export default function MapPage({ position }: MapProps) {
    
    const courierIcon = L.icon({
        iconUrl: '/courier.png',      // путь относительно /public
        iconSize: [40, 40],                 // размер иконки
        iconAnchor: [20, 40],               // точка "под ножкой", куда привязываем маркер
        popupAnchor: [0, -40],              // позиция всплывающей подсказки
    })
    return (
                <Map className={styles.homeMap} width="800" height="400" center={position} zoom={12}>
                    {({ TileLayer, Marker, Popup }: any) => (
                        <>
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution="&copy; <a href=&quot;http://osm.org/copyright&quot;>OpenStreetMap</a> contributors"
                            />
                            <Marker position={position} icon={courierIcon}>
                                <Popup>
                                    Courier
                                </Popup>
                            </Marker>
                        </>
                    )}
                </Map>
    )
}