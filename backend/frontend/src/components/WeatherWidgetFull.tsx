// src/components/WeatherWidgetSimple.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function WeatherWidgetSimple() {
    const [weather, setWeather] = useState<any>(null);

    useEffect(() => {
        const latitude = 48.8566;
        const longitude = 2.3522;

        axios
            .get(`https://api.open-meteo.com/v1/forecast`, {
                params: {
                    latitude,
                    longitude,
                    current_weather: true,
                    timezone: 'Europe/Paris',
                },
            })
            .then((response) => {
                setWeather(response.data.current_weather);
            });
    }, []);

    if (!weather) return null;

    return (
        <div className="fixed top-6 right-6 z-50 max-w-xs w-full">
            <div
                className="p-4 rounded-xl shadow-lg text-white bg-cover bg-center backdrop-blur-sm border border-white/20"
                style={{
                    backgroundImage: "url('https://i.imgur.com/dpqZJV5.jpg')",
                }}
            >
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-sm font-semibold mb-1">Météo à Paris</h3>
                        <p className="text-sm">Temp : {weather.temperature}°C</p>
                        <p className="text-sm">Vent : {weather.windspeed} km/h</p>
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-bold">{weather.temperature}°</div>
                        <div className="text-md">🌤️</div>
                    </div>
                </div>
                <p className="text-[10px] text-right text-white/60 mt-2">Données : Open-Meteo</p>
            </div>
        </div>
    );
}
