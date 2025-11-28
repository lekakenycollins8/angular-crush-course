import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { ServicesDemo } from './services-demo/services-demo';
import { ScopedServices } from './scoped-services/scoped-services';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'about',
        component: About,
    },
    {
        path: 'contact',
        component: Contact,
    },
    {
        path: 'services',
        component: ServicesDemo,
    },
    {
        path: 'scoped-services',
        component: ScopedServices,
    },
];
