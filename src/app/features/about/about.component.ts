import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Experience {
  years: string;
  role: string;
  firm: string;
  description: string;
}

interface Education {
  year: string;
  degree: string;
  institution: string;
}

interface Skill {
  name: string;
  level: number; // 0–100
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  experience: Experience[] = [
    {
      years: '2005 – Present',
      role: 'Practicing Advocate',
      firm: 'Independent Practice, Mumbai',
      description: 'Provides legal services in criminal defense, family law, divorce, domestic violence, motor accident claims, and agreement drafting. Represents clients in City Civil Court, Family Courts, and Metropolitan Magistrate Courts in Mumbai.'
    },
    {
      years: '2005',
      role: 'Enrolled Advocate',
      firm: 'Bar Council of Maharashtra & Goa',
      description: 'Officially enrolled with the Bar Council and began legal practice in Mumbai. Member of Mulund Bar Association.'
    }
  ];

  education: Education[] = [
    {
      year: '2005',
      degree: 'B.Com LLB',
      institution: 'Government Law College (GDC), Mumbai'
    },
    
  ];

  skills: Skill[] = [
    { name: 'Criminal Defense', level: 98 },
    { name: 'Family Law & Divorce', level: 95 },
    { name: 'Domestic Violence Cases', level: 92 },
    { name: 'Motor Accident Claims', level: 88 },
    { name: 'Contract Drafting & Vetting', level: 85 },
    { name: 'Property & Dowry Cases', level: 82 }
  ];

  awards = [
    { year: '2025', title: 'LawRato Verified Advocate – Top Rated' },
    { year: '2024', title: 'Recognized for 20+ Years of Legal Excellence in Mumbai' },
    { year: '2023', title: 'Mulund Bar Association – Outstanding Advocate Award' },
    { year: '2022', title: 'Best Legal Services in Family & Criminal Law' }
  ];
}