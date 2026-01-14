import React from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Navigate } from 'react-router-dom';
import { Car, CarTypeMap, FuelTypeMap, TransmissionMap, DrivetrainMap } from '../../Models/Car'; 
import './Details.css';



export default function CarDetails() {
    const { id } = useParams<{ id: string }>();
    const [car, setCar] = useState<Car | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        setLoading(true);
        const fetchCarById = async () => {
        try {
            const response = await axios.get(`https://localhost:7045/api/Cars/${id}`);
            setCar(response.data);
        } catch (err: any) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                setNotFound(true);
                return;
            }
            setError('Error fetching cars');
        } finally {
            setLoading(false);
        }
    };

        fetchCarById();
     }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (notFound) return <Navigate to="/not-found" replace />;
    if (!car) return <p>Car not found</p>;

    return (
        <div className="car-details">
            <h2>Szczegóły samochodu</h2>
            <dl>
                <dt><strong>Marka</strong></dt>
                <dd>{car.make || '-'}</dd>

                <dt><strong>Model</strong></dt>
                <dd>{car.model || '-'}</dd>

                <dt><strong>Generacja</strong></dt>
                <dd>{car.generation || '-'}</dd>

                <dt><strong>Rocznik</strong></dt>
                <dd>{car.yearOfProduction || '-'}</dd>

                <dt><strong>Liczba drzwi</strong></dt>
                <dd>{car.doorsNumber ?? '-'}</dd>

                <dt><strong>Liczba miejsc</strong></dt>
                <dd>{car.seatsNumber ?? '-'}</dd>

                <dt><strong>Typ pojazdu</strong></dt>
                <dd>{CarTypeMap[car.type] || 'Unknown'}</dd>

                <dt><strong>Typ paliwa</strong></dt>
                <dd>{FuelTypeMap[car.fuel] || 'Unknown'}</dd>

                <dt><strong>Skrzynia biegów</strong></dt>
                <dd>{TransmissionMap[car.transmission] || 'Unknown'}</dd>

                <dt><strong>Napęd</strong></dt>
                <dd>{DrivetrainMap[car.drive] || 'Unknown'}</dd>

                <dt><strong>Typ silnika</strong></dt>
                <dd>{car.engineType || '-'}</dd>

                <dt><strong>Nazwa silnika</strong></dt>
                <dd>{car.engineName || '-'}</dd>

                <dt><strong>Pojemność silnika</strong></dt>
                <dd>{car.engineCapacity ? `${car.engineCapacity} cc` : '-'}</dd>

                <dt><strong>Moc (KM)</strong></dt>
                <dd>{car.horsePower ?? '-'}</dd>

                <dt><strong>Moment obrotowy (Nm)</strong></dt>
                <dd>{car.torque ?? '-'}</dd>

                <dt><strong>Przyspieszenie (0-100 km/h)</strong></dt>
                <dd>{car.acceleration0To100KmH ? `${car.acceleration0To100KmH} s` : '-'}</dd>

                <dt><strong>Vmax</strong></dt>
                <dd>{car.topSpeedKmH ? `${car.topSpeedKmH} km/h` : '-'}</dd>

                <dt><strong>Zużycie paliwa</strong></dt>
                <dd>{car.fuelConsumptionLPer100Km ? `${car.fuelConsumptionLPer100Km} L/100km` : '-'}</dd>

                <dt><strong>Pojemność baku</strong></dt>
                <dd>{car.fuelTankCapacityL ? `${car.fuelTankCapacityL} L` : '-'}</dd>

                <dt><strong>Waga</strong></dt>
                <dd>{car.weightKg ? `${car.weightKg} kg` : '-'}</dd>
            </dl>
        </div>
    );
};