import React, { useEffect, useState } from 'react';
import axios from 'axios';   
import { Link, useNavigate } from 'react-router-dom';
import { Car, FuelTypeMap, CarTypeMap, DrivetrainMap, TransmissionMap } from '../../Models/Car';
import './List.css';

export default function CarList() {
    
    const [cars, setCars] = useState<Car[]>([]);
    const [rawResponse, setRawResponse] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [deletingIds, setDeletingIds] = useState<number[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const extractArrayFromResponse = (data: any, depth = 0): Car[] => {
            if (Array.isArray(data)) return data as Car[];
            if (!data || typeof data !== 'object') return [];

            const keys = Object.keys(data);
            const findKey = (names: string[]) => {
                for (const k of keys) {
                    if (names.includes(k) || names.includes(k.toLowerCase())) return k;
                }
                return undefined;
            };
            const arrKey = findKey(['data', 'items', 'cars']);
            if (arrKey && Array.isArray(data[arrKey])) return data[arrKey] as Car[];

            for (const key of keys) {
                const val = data[key];
                if (Array.isArray(val)) {
                    if (val.length === 0) return val as Car[];
                    const first = val[0];
                    if (first && typeof first === 'object' && ('id' in first || 'make' in first)) return val as Car[];
                }
            }

            if (depth < 3) {
                for (const key of keys) {
                const nested = data[key];
                if (nested && typeof nested === 'object') {
                    const found = extractArrayFromResponse(nested, depth + 1);
                    if (found && found.length > 0) return found;
                }
            }
            }

            const hasCarProps = ['id', 'make', 'model'].every(p => p in data);
            if (hasCarProps) return [data as Car];
            return [];
        };


        const fetch = async () => {
            setLoading(true);
            try {
                const response = await axios.get('https://localhost:7045/api/cars/');
                const respData = response.data;
                setRawResponse(respData);
                console.debug('Cars API response', respData);
                const carArray = extractArrayFromResponse(respData);
                console.debug('Extracted car array length:', carArray.length);
                setCars(carArray);
            } catch (err) {
                console.error('Error fetching cars:', err);
                setError('Error fetching cars');
            } finally {
                setLoading(false);
            }
        };

        fetch();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;


    const handleDelete = async (id: number) => {
        if (!window.confirm('Czy na pewno chcesz usunąć ten samochód?')) return;
        setDeletingIds(prev => [...prev, id]);
        try {
            await axios.delete(`https://localhost:7045/api/cars/${id}`);
            setCars(prev => prev.filter(c => c.id !== id));
        } catch (err: any) {
            console.error('Error deleting car', err);
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                navigate('/not-found', { replace: true });
                return;
            }
            setError('Error deleting car');
        } finally {
            setDeletingIds(prev => prev.filter(d => d !== id));
        }
    };

    return (
        <div className="car-list container">
            <h2>Lista samochodów</h2>
            {cars.length === 0 ? (
                <div>
                    <p>Brak samochodów do wyświetlenia</p>
                </div>
            ) : (
                <ul id="car-list-ul">
                    {cars.map(car => (
                    <li key={car.id} className="car-item">
                        <h2>{car.make} {car.model} {car.yearOfProduction}</h2>
                        <p>Car Type: {CarTypeMap[car.type] || 'Unknown'}</p>
                        <p>Engine Capacity: {car.engineCapacity ? `${car.engineCapacity} cc` : '-'}</p>
                        <p>Fuel Type: {FuelTypeMap[car.fuel] || 'Unknown'}</p>
                        <p>Fuel Consumption: {car.fuelConsumptionLPer100Km ? `${car.fuelConsumptionLPer100Km} L/100km` : '-'}</p>
                        <p>Transmission: {TransmissionMap[car.transmission] || 'Unknown'}</p>
                        <p>Drivetrain: {DrivetrainMap[car.drive] || 'Unknown'}</p>
                        <div className="actions gap-2 d-flex flex-column align-items-center">
                            <Link to={`/cars/${car.id}`} className="btn btn-sm btn-primary">Szczegóły</Link>
                            <Link to={`/edit/${car.id}`} className="btn btn-sm btn-outline-secondary">Edytuj</Link>
                            <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(car.id)}
                                disabled={deletingIds.includes(car.id)}
                            >
                                {deletingIds.includes(car.id) ? 'Usuwanie...' : 'Usuń'}
                            </button>
                        </div>
                    </li>
                ))}
                </ul>
            )}
        </div>
    );
};
