export interface CatalogDBI {
    id: number;
    name: string;
    img: string;
    title: string;
    drive: string;
    powerReserve: string;
    mileage: number;
    yearOfManufacture: number;
    price: number;
    more: {
        imgs: string[];
        brand: string;
        model: string;
        bodyType: string;
        type: string;
        power: string;
        battery: string;
        chargingTime: string;
        acceleration: string;
        maxSpeed: string;
        description: string[]
    }
}