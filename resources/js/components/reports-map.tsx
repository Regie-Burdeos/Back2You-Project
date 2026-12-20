import { Link } from '@inertiajs/react';
import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo } from 'react';
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet';

export type Pin = {
    id: number;
    type: 'lost' | 'found';
    title: string;
    category: string;
    place_name: string;
    latitude: number | string;
    longitude: number | string;
    status: string;
    event_date: string;
};

const pixelHeadingStyle = {
    fontFamily: '"Silkscreen", "Press Start 2P", "VT323", monospace',
    letterSpacing: '0.04em',
};

const pixelBodyStyle = {
    fontFamily: '"VT323", "Silkscreen", ui-monospace, SFMono-Regular, monospace',
    letterSpacing: '0.02em',
};

const DEFAULT_CENTER: [number, number] = [8.9475, 125.5406];

function FitBounds({ points }: { points: [number, number][] }) {
    const map = useMap();

    useEffect(() => {
        if (points.length === 1) {
            map.setView(points[0], 17);
        } else if (points.length > 1) {
            map.fitBounds(points, { padding: [40, 40], maxZoom: 18 });
        }
    }, [map, points]);

    return null;
}

export default function ReportsMap({ pins }: { pins: Pin[] }) {
    const valid = useMemo(
        () =>
            pins
                .map((pin) => ({
                    ...pin,
                    lat: Number(pin.latitude),
                    lng: Number(pin.longitude),
                }))
                .filter((pin) => Number.isFinite(pin.lat) && Number.isFinite(pin.lng)),
        [pins],
    );

    const points = useMemo<[number, number][]>(
        () => valid.map((pin) => [pin.lat, pin.lng]),
        [valid],
    );

    return (
        <MapContainer
            center={DEFAULT_CENTER}
            zoom={13}
            scrollWheelZoom
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FitBounds points={points} />

            {valid.map((pin) => (
                <CircleMarker
                    key={pin.id}
                    center={[pin.lat, pin.lng]}
                    radius={11}
                    pathOptions={{
                        color: '#0a0a0a',
                        weight: 3,
                        fillColor: pin.type === 'lost' ? '#ff9eb5' : '#6ef3c5',
                        fillOpacity: 1,
                    }}
                >
                    <Popup>
                        <div className="space-y-1">
                            <p className="text-xs uppercase" style={pixelHeadingStyle}>
                                {pin.type} - {pin.status}
                            </p>
                            <p className="text-xl font-bold" style={pixelBodyStyle}>
                                {pin.title}
                            </p>
                            <p className="text-lg" style={pixelBodyStyle}>
                                {pin.category} - {pin.place_name}
                            </p>
                            <p className="text-lg text-neutral-500" style={pixelBodyStyle}>
                                {String(pin.event_date).split('T')[0]}
                            </p>
                            <Link
                                href={`/reports/${pin.id}`}
                                className="inline-block text-lg underline"
                                style={pixelBodyStyle}
                            >
                                Open report
                            </Link>
                        </div>
                    </Popup>
                </CircleMarker>
            ))}
        </MapContainer>
    );
}