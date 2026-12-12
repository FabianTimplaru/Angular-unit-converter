import { Component, input, computed, inject, effect } from '@angular/core';
import type { CategoryId } from '../../models/category';
import { CATEGORIES } from '../../data/categories';
import { MatIconModule } from '@angular/material/icon';
import { Conversion } from '../../services/conversion';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { DEFAULT_UNITS } from '../../data/default-units';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { DecimalPipe } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyConverter } from '../currency-converter/currency-converter';

@Component({
  imports: [
    MatIconModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    DecimalPipe,
    CurrencyConverter
  ],
  selector: 'app-converter',
  styleUrl: './converter.scss',
  templateUrl: './converter.html',
})
export class Converter {

  private readonly conversion = inject(Conversion);
  readonly categoryId = input.required<CategoryId>();

  //Reactive form
  readonly form = new FormGroup({
    amount: new FormControl<number | null>(1, {
      validators: [
        Validators.required,
        Validators.min(0)
      ]
    }),
    fromUnitId: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    toUnitId: new FormControl<string>('', {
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

  //Computed signals
  readonly fromUnit = computed(() => this.units().find(unit => unit.id === this.formValue().fromUnitId));
  readonly toUnit = computed(() => this.units().find(unit => unit.id === this.formValue().toUnitId));

  readonly result = computed<number | null>(() => {
    const category = this.categoryId();
    const { amount, fromUnitId, toUnitId } = this.formValue();

    if (
      category === 'currency' ||
      amount === null ||
      !Number.isFinite(amount) ||
      amount < 0 ||
      !fromUnitId ||
      !toUnitId
    ) {
      return null;
    }
    try {
      return this.conversion.convert(
        category,
        amount,
        fromUnitId,
        toUnitId
      );
    } catch {
      return null;
    }
  });

  readonly conversionError = computed<string | null>(() => {
    const { amount } = this.formValue();

    if (
      this.categoryId() === 'currency' ||
      amount === null ||
      !Number.isFinite(amount) ||
      amount < 0 ||
      !this.fromUnit() ||
      !this.toUnit()
    ) {
      return null;
    }

    return this.result() === null
      ? 'The conversion result exceeds the supported numerical range.'
      : null;
  });

  readonly conversionFactor = computed<number | null>(() => {
    const category = this.categoryId();
    const { fromUnitId, toUnitId } = this.formValue();
    if (category === 'currency' || !fromUnitId || !toUnitId) {
      return null;
    }

    try {
      return this.conversion.getConversionFactor(category, fromUnitId, toUnitId);
    } catch {
      return null;
    }
  });

  readonly category = computed(() => CATEGORIES.find(category => category.id === this.categoryId()));
  readonly units = computed(() => {
    const category = this.categoryId();

    return category === 'currency'
      ? []
      : this.conversion.getUnits(category);
  });

  // Constructor
  constructor() {
    effect(() => {
      const category = this.categoryId();

      if (category === 'currency') {
        return;
      }

      const defaults = DEFAULT_UNITS[category];

      this.form.reset({
        amount: 1,
        fromUnitId: defaults.from,
        toUnitId: defaults.to
      });
    });
  }

  swapUnits(): void {
    const { fromUnitId, toUnitId } = this.formValue();
    this.form.patchValue({
      fromUnitId: toUnitId,
      toUnitId: fromUnitId
    });
  }

}
