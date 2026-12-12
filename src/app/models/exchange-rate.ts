export interface ExchangeRate {
    date: string | null;
    base: string;
    quote: string;
    rate: number;
}

export type ExchangeRateState = { status: 'loading'; } | { status: 'success'; data: ExchangeRate; } | { status: 'error'; message: string; };
