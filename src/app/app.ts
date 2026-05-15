import { Component } from '@angular/core';

import { NavbarComponent } from './app/layout/navbar/navbar';
import { HeroComponent } from './app/sections/hero/hero';
import { ServicesComponent } from './app/sections/services/services';
import { AboutComponent } from './app/sections/about/about';
import { ContactComponent } from './app/sections/contact/contact';
import { FooterComponent } from './app/layout/footer/footer';
import { WhyUsComponent } from './app/sections/why-us/why-us';
import { PricingComponent } from './app/sections/pricing/pricing';
import { ImpactComponent } from './app/sections/impact/impact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ServicesComponent,
    AboutComponent,
    ContactComponent,
    FooterComponent,
    WhyUsComponent,
    PricingComponent,
    ImpactComponent
  ],
  template: `
    <app-navbar></app-navbar>
    <app-hero></app-hero>
    <app-impact></app-impact>
    <app-services></app-services>
    <app-about></app-about>
    <app-contact></app-contact>
    <app-why-us></app-why-us>
    <app-pricing></app-pricing>
    <app-footer></app-footer>
  `
})
export class App {}