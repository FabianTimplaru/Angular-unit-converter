import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import type { CurrencyDefinition } from '../models/currencyDefinition';
import { CURRENCIES } from '../data/currencies';
import { of, throwError, map, timeout } from 'rxjs';
import type { ExchangeRate } from '../models/exchange-rate';
import type { Observable } from 'rxjs';

@Service()
export class Currency {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'https://api.frankfurter.dev/v2';

    getCurrencies(): CurrencyDefinition[] {
        return CURRENCIES;
    }

    getExchangeRate(from: string, to: string): Observable<ExchangeRate> {
        const validFrom = CURRENCIES.some(currency => currency.code === from);
        const validTo = CURRENCIES.some(currency => currency.code === to);

        if (!validFrom || !validTo) {
            return throwError(() => new Error(`Invalid currency code(s): ${from}, ${to}`));
        }

        if (from === to) {
            return of({
                date: null,
                base: from,
                quote: to,
                rate: 1
            });
        }

        const url = `${this.apiUrl}/rate/${from}/${to}`;

        return this.http.get<ExchangeRate>(url).pipe(
            timeout(10000),
            map(response => {
                if (!Number.isFinite(response.rate) || response.rate <= 0) {
                    throw new Error('Invalid exchange rate received');
                }

                if (response.base !== from || response.quote !== to) {
                    throw new Error('Unexpected currency pair received');
                }

                if (
                    typeof response.date !== 'string' ||
                    !/^\d{4}-\d{2}-\d{2}$/.test(response.date)
                ) {
                    throw new Error('Invalid exchange rate date received');
                }

                return response;
            })
        );
    }

    convert(amount: number, rate: number): number {
        if (
            !Number.isFinite(amount) ||
            amount < 0 ||
            !Number.isFinite(rate) ||
            rate <= 0
        ) {
            throw new Error('Invalid amount or rate');
        }
        const result = amount * rate;

        if (!Number.isFinite(result)) {
            throw new Error(`Invalid conversion result: ${result}`);
        }

        return result;
    }
}
