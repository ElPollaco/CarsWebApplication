import React, { useState, useEffect } from 'react';
import { Car, CarTypeMap, FuelTypeMap, TransmissionMap, DrivetrainMap } from '../../Models/Car';
import './Form.css';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function CarForm() {
    const { id } = useParams<{ id?: string }>();
    const navigate = useNavigate();
    const [car, setCar] = useState<Car | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const initialEmptyCar: Car = {
            id: 0,
            make: '',
            model: '',
            type: 0,
            fuel: 0,
            transmission: 0,
            drive: 0
        } as Car;

        if (!id) {
            setCar(initialEmptyCar);
            setLoading(false);
            setError(null);
            return;
        }

        setLoading(true);
        const fetchCarById = async () => {
            try {
                const response = await axios.get(`https://localhost:7045/api/Cars/${id}`);
                setCar(response.data);
            } catch (err: any) {
                if (axios.isAxiosError(err) && err.response?.status === 404) {
                    navigate('/not-found', { replace: true });
                    return;
                }
                setError('Error fetching cars');
            } finally {
                setLoading(false);
            }
        };
        fetchCarById();
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (!car) return;
        const { name, value } = e.target;

        const numericFields = new Set([
            'id', 'doorsNumber', 'seatsNumber', 'engineCapacity', 'horsePower', 'torque',
            'acceleration0To100KmH', 'topSpeedKmH', 'fuelConsumptionLPer100Km', 'fuelTankCapacityL',
            'weightKg', 'type', 'fuel', 'transmission', 'drive'
        ]);

        let parsedValue: any = value;
        if (numericFields.has(name)) {
            parsedValue = value === '' ? undefined : Number(value);
            if (isNaN(parsedValue as number)) parsedValue = undefined;
        }

        setCar({
            ...car,
            [name]: parsedValue,
        } as Car);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!car) return;
        try {
            if (id) {
                await axios.put(`https://localhost:7045/api/Cars/${id}`, car);
            } else {
                const { id: _id, ...payload } = car as any;
                await axios.post(`https://localhost:7045/api/Cars`, payload);
            }
            navigate('/cars');
        } catch (err: any) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                navigate('/not-found', { replace: true });
                return;
            }

            if (err.response?.status === 400) {
                setError("Błąd danych – sprawdź wprowadzone informacje.");
                return;
            }
        }
    };


    const isEditMode = Boolean(id);

    return (
        <div className="car-form">
            <h2>{isEditMode ? 'Edytuj samochód' : 'Dodaj samochód'}</h2>
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!loading && car && (
                <form onSubmit={handleSubmit}>
                    <label>
                        Marka:
                        <input name="make" value={car.make} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Model:
                        <input name="model" value={car.model} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Generacja:
                        <input name="generation" value={car.generation ?? 'Brak danych'} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Rocznik:
                        <input name="yearOfProduction" value={car.yearOfProduction} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Liczba drzwi:
                        <input name="doorsNumber" type="number" value={car.doorsNumber ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Liczba miejsc:
                        <input name="seatsNumber" type="number" value={car.seatsNumber ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Typ pojazdu:
                        <select name="type" value={(car.type ?? 0).toString()} onChange={handleChange} className="form-select">
                            {Object.entries(CarTypeMap).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </label>
                    <br />
                    <label>
                        Typ paliwa:
                        <select name="fuel" value={(car.fuel ?? 0).toString()} onChange={handleChange} className="form-select">
                            {Object.entries(FuelTypeMap).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </label>
                    <br />
                    <label>
                        Skrzynia biegów:
                        <select name="transmission" value={(car.transmission ?? 0).toString()} onChange={handleChange} className="form-select">
                            {Object.entries(TransmissionMap).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </label>
                    <br />
                    <label>
                        Napęd:
                        <select name="drive" value={(car.drive ?? 0).toString()} onChange={handleChange} className="form-select">
                            {Object.entries(DrivetrainMap).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </label>
                    <hr />
                    <label>
                        Typ silnika:
                        <input name="engineType" value={car.engineType ?? 'Brak danych'} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Nazwa silnika:
                        <input name="engineName" value={car.engineName ?? 'Brak danych'} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Pojemność (cc):
                        <input name="engineCapacity" type="number" value={car.engineCapacity ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Moc (KM):
                        <input name="horsePower" type="number" value={car.horsePower ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Moment obrotowy (Nm):
                        <input name="torque" type="number" value={car.torque ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Przyspieszenie 0-100 km/h (s):
                        <input name="acceleration0To100KmH" type="number" step="0.1" value={car.acceleration0To100KmH ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Top speed (km/h):
                        <input name="topSpeedKmH" type="number" value={car.topSpeedKmH ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Zużycie paliwa (L/100km):
                        <input name="fuelConsumptionLPer100Km" type="number" step="0.1" value={car.fuelConsumptionLPer100Km ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Pojemność baku (L):
                        <input name="fuelTankCapacityL" type="number" value={car.fuelTankCapacityL ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <label>
                        Waga (kg):
                        <input name="weightKg" type="number" value={car.weightKg ?? 0} onChange={handleChange} className="form-control" />
                    </label>
                    <br />
                    <button type="submit" className="btn btn-primary">Zapisz</button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/cars')}>Anuluj</button>
                </form>
            )}
            {!loading && !car && isEditMode && <p>Car not found</p>}
        </div>
    );
};