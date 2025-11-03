import { Error } from './data';

export class Currency {
    success: true|false;
    results: string;
    error: Error;
    data: CurrencyData[] = [];
}

export class CurrencyData {
    ref: number;
    title: string;
    symbol: string;
}