export interface values {
    firstValue: number;
    secondValue: number;
}

export interface filtersType {
    drive: string[];
    mileage: {
        isChecked: boolean;
        values: values[]
    };
    yearOfManufacture: {
        isChecked: boolean;
        values: values[]
    };
    price: {
        isChecked: boolean;
        values: values[]
    }
}