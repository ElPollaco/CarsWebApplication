export enum CarType {
    None = "None",
    Hatchback = "Hatchback",
    Sedan = "Sedan",
    SUV = "SUV",
    Wagon = "Wagon",
    Truck = "Truck",
    Coupe = "Coupe",
    Convertible = "Convertible",
    Pickup = "Pickup",
    Van = "Van",
    Minivan = "Minivan",
    Crossover = "Crossover",
    Roadster = "Roadster",
    Limousine = "Limousine",
    Sportscar = "Sportscar",
    Supercar = "Supercar",
    Hypercar = "Hypercar"
}

export const CarTypeMap: Record<number, string> = {
    0: CarType.None,
    1: CarType.Hatchback,
    2: CarType.Sedan,
    3: CarType.SUV,
    4: CarType.Wagon,
    5: CarType.Truck,
    6: CarType.Coupe,
    7: CarType.Convertible,
    8: CarType.Pickup,
    9: CarType.Van,
    10: CarType.Minivan,
    11: CarType.Crossover,
    12: CarType.Roadster,
    13: CarType.Limousine,
    14: CarType.Sportscar,
    15: CarType.Supercar,
    16: CarType.Hypercar
};



export enum FuelType {
    None = "None",
    Gasoline = "Gasoline",
    Diesel = "Diesel",
    Electric = "Electric",
    Hybrid = "Hybrid",
    Hydrogen = "Hydrogen"
};

export const FuelTypeMap: Record<number, string> = {
    0: FuelType.None,
    1: FuelType.Gasoline, 
    2: FuelType.Diesel,
    3: FuelType.Electric,
    4: FuelType.Hybrid,
    5: FuelType.Hydrogen
};  



export enum Transmission {
    None = "None",
    Manual = "Manual",
    Automatic = "Automatic",
    SemiAutomatic = "Semi-Automatic",
    CVT = "CVT"
};

export const TransmissionMap: Record<number, string> = {
    0: Transmission.None,
    1: Transmission.Manual,
    2: Transmission.Automatic,
    3: Transmission.SemiAutomatic,
    4: Transmission.CVT
};



export enum Drivetrain {
    None = "None",
    FWD = "FWD",
    RWD = "RWD",
    AWD = "AWD"
};

export const DrivetrainMap: Record<number, string> = {
    0: Drivetrain.None,
    1: Drivetrain.FWD,
    2: Drivetrain.RWD,
    3: Drivetrain.AWD
};



export interface Car {
    id: number;
    make: string;
    model: string;
    generation?: string;
    yearOfProduction?: string;
    doorsNumber?: number;
    seatsNumber?: number;
    engineType?: string;
    engineName?: string;
    engineCapacity?: number;
    horsePower?: number;
    torque?: number;
    acceleration0To100KmH?: number;
    topSpeedKmH?: number;
    fuelConsumptionLPer100Km?: number;
    fuelTankCapacityL?: number;
    weightKg?: number;
    type: number;
    fuel: number;
    transmission: number;
    drive: number;
}