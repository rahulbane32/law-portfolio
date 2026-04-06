import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'Home',     path: '/' },
    { label: 'About',    path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact',  path: '/contact' }
  ];

  practiceAreas = [
    'Corporate Law',
    'Criminal Defense',
    'Family Law',
    'Estate Planning',
    'Real Estate Law',
    'Civil Litigation'
  ];

  contactInfo = {
    address: 'Shreenath Residency No.1, Shop No. 3, \nJaideep Nagar,Nahur(E),Mumbai-400042',
    phone: '+91 8655402909',
    email: 'rajesh20bane@gmail.com',
    hours: 'Mon–Fri: 9:00 AM – 6:00 PM'
  };
}
