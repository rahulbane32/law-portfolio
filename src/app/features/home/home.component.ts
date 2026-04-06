import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface ServicePreview {
  icon: string;
  title: string;
  description: string;
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  initials: string;
}

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  stats: Stat[] = [
   { value: '20+', label: 'Years of Experience' },
  { value: '500+', label: 'Cases Handled' },
  { value: '95%', label: 'Success Rate' },
  { value: '1000+', label: 'Happy Clients' }
  ];

  services: ServicePreview[] = [
    {
      icon: '⚖️',
      title: 'Corporate Law',
      description: 'Strategic legal counsel for businesses of all sizes — from formation and contracts to mergers and compliance.'
    },
    {
      icon: '🛡️',
      title: 'Criminal Defense',
      description: 'Aggressive, experienced representation to protect your rights and freedom in any criminal proceeding.'
    },
    {
      icon: '👨‍👩‍👧',
      title: 'Family Law',
      description: 'Compassionate guidance through divorce, custody, adoption, and all sensitive family legal matters.'
    },
    {
      icon: '🏛️',
      title: 'Civil Litigation',
      description: 'Skilled trial advocacy and dispute resolution to achieve the best possible outcome for your case.'
    }
  ];

  testimonials: Testimonial[] = [
  {
    quote: 'I was falsely accused and didn’t know where to turn. Rajesh guided me through the legal process with patience and expertise, and my name was cleared. Truly a remarkable lawyer.',
    author: 'Ravi Sharma',
    role: 'Client, Criminal Defense',
    initials: 'RS'
  },
  {
    quote: 'During my divorce, Rajesh Sir handled everything with compassion and professionalism. He made a very stressful situation manageable and helped me reach a fair settlement.',
    author: 'Anjali Mehta',
    role: 'Client, Family Law',
    initials: 'AM'
  },
  {
    quote: 'ADV Rajesh Bane helped me navigate a complex property dispute and ensured my rights were fully protected. His knowledge of Indian law is unmatched.',
    author: 'Suresh Kumar',
    role: 'Client, Civil Litigation',
    initials: 'SK'
  }
];
}
