import { Component, inject, computed } from '@angular/core';
import { Currency } from '../../services/currencies';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import {
  map,
  startWith,
  distinctUntilChanged,
  switchMap,
  catchError,
  of
} from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import type { ExchangeRateState } from '../../models/exchange-rate';
import { ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DecimalPipe, DatePipe } from '@angular/common';


@Component({
  imports: [
    ReactiveFormsModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    DecimalPipe,
    DatePipe
  ],
  selector: 'app-currency-converter',
  styleUrl: './currency-converter.scss',
  templateUrl: './currency-converter.html',
})

export class CurrencyConverter {
  private readonly currencies = inject(Currency);
  readonly availableCurrencies = this.currencies.getCurrencies();

  //Reactive form
  readonly form = new FormGroup({
    amount: new FormControl<number | null>(1, {
      validators: [
        Validators.required,
        Validators.min(0)
      ]
    }),
    fromCurrency: new FormControl<string>('EUR', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    toCurrency: new FormControl<string>('USD', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  readonly formValue = toSignal(
    this.form.valueChanges.pipe(
      map(() => this.form.getRawValue())
    ),
    {
      initialValue: this.form.getRawValue()
    }
  );

  readonly exchangeRateState = toSignal(
    this.form.valueChanges.pipe(

      map(() => this.form.getRawValue()),

      startWith(this.form.getRawValue()),

      map(({ fromCurrency, toCurrency }) => ({
        fromCurrency,
        toCurrency
      })),

      distinctUntilChanged(
        (previous, current) =>
          previous.fromCurrency === current.fromCurrency &&
          previous.toCurrency === current.toCurrency
      ),

      switchMap(({ fromCurrency, toCurrency }) =>
        this.currencies.getExchangeRate(fromCurrency, toCurrency).pipe(

          map((exchangeRate): ExchangeRateState => ({
            status: 'success',
            data: exchangeRate
          })),

          catchError(() =>
            of<ExchangeRateState>({
              status: 'error',
              message: 'Unable to retrieve the exchange rate.'
            })
          ),

          startWith({ status: 'loading' } as const)
        )
      )
    ),
    { requireSync: true }
  );

  readonly result = computed<number | null>(() => {
    const { amount } = this.formValue();
    const state = this.exchangeRateState();

    if (
      amount === null ||
      !Number.isFinite(amount) ||
      amount < 0 ||
      state.status !== 'success'
    ) {
      return null;
    }

    try {
      return this.currencies.convert(amount, state.data.rate);
    } catch {
      return null;
    }
  });

  readonly conversionError = computed<string | null>(() => {
    const { amount } = this.formValue();
    const state = this.exchangeRateState();

    if (
      amount === null ||
      !Number.isFinite(amount) ||
      amount < 0 ||
      state.status !== 'success'
    ) {
      return null;
    }

    return this.result() === null
      ? 'The conversion result exceeds the supported numerical range.'
      : null;
  });

  swapCurrencies(): void {
    const { fromCurrency, toCurrency } = this.formValue();
    this.form.patchValue({
      fromCurrency: toCurrency,
      toCurrency: fromCurrency
    });
  }
}
