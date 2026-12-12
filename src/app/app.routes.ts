import { Routes } from '@angular/router';
import { CATEGORIES } from './data/categories';
import { Converter } from './components/converter/converter';

const categoryRoutes: Routes = CATEGORIES.map(category => ({
    path: category.id,
    component: Converter,
    data: {
        categoryId: category.id
    },
    title: `${category.name} | CONVEX`
}));

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'distance',
        pathMatch: 'full'
    },
    ...categoryRoutes,
    { path: '**', redirectTo: 'distance' }
];


