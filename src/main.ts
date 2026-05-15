import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

import AOS from 'aos';
import 'aos/dist/aos.css';

AOS.init({
  duration: 900,
  once: true
});

bootstrapApplication(App)
  .catch(err => console.error(err));