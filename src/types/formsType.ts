export interface FormValues {
    name: string;
    phone: string;
    date?: {
        exist: boolean;
        value: string;
    };
    time?: {
        exist: boolean;
        value: string;
    };
    agree: boolean;
    text?: {
        exist: boolean;
        value: string;
    };
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;