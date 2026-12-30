import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Models } from './models/models';
import { Information } from './information/information';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'about',
        component: About
    },
    {
        path: 'models',
        component: Models
    },
    {
        path: 'information',
        component: Information
    },
    {
        path: 'contact',
        component: Contact
    }
];
