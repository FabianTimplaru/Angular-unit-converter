import { Component, input, computed } from '@angular/core';
import type { CategoryId } from '../../models/category';
import { CATEGORIES } from '../../data/categories';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [MatIconModule],
  selector: 'app-converter',
  styleUrl: './converter.scss',
  templateUrl: './converter.html',
})
export class Converter {
  readonly categoryId = input.required<CategoryId>();
  readonly category = computed(() => CATEGORIES.find(category => category.id === this.categoryId()));
}
