import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PracticeArea {
  icon: string;
  title: string;
  description: string;
  bullets: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  practiceAreas: PracticeArea[] = [
    {
      icon: '🛡️',
      title: 'Criminal Defense',
      description: 'Protecting your rights in criminal cases with relentless advocacy. Experienced in cases under IPC, POCSO Act, and Anticorruption laws.',
      bullets: [
        'Criminal Cases & Trials',
        'Anticipatory Bail & Regular Bail',
        'POCSO Act Matters',
        'Anti-Corruption & PMLA Cases',
        'Domestic Violence & Abuse Cases',
        'Appeals & Legal Remedies'
      ]
    },
    {
      icon: '👨‍👩‍👧',
      title: 'Family Law',
      description: 'Guiding families through divorce, custody, and domestic disputes with sensitivity and expertise, protecting both rights and relationships.',
      bullets: [
        'Divorce & Separation',
        'Child Custody & Visitation',
        'Maintenance & Alimony',
        'Court Marriage & Dowry Cases',
        'Domestic Violence Protection',
        'Adoption & Guardianship'
      ]
    },
    {
      icon: '🏢',
      title: 'Corporate & Contract Law',
      description: 'Supporting businesses and individuals in drafting, reviewing, and enforcing contracts, and handling commercial disputes in Indian courts.',
      bullets: [
        'Contract Drafting & Vetting',
        'Agreements & Legal Documentation',
        'Commercial Disputes',
        'Consumer & Business Matters',
        'Compliance Guidance',
        'Negotiation & Advisory'
      ]
    },
    {
      icon: '🏍️',
      title: 'Motor Accident & Compensation',
      description: 'Helping victims of accidents claim compensation efficiently, representing them in claims before Motor Accident Claims Tribunals.',
      bullets: [
        'Motor Accident Claims',
        'Insurance Dispute Resolution',
        'Compensation Calculation & Filing',
        'Legal Representation in Tribunal',
        'Injury & Damage Claims',
        'Settlement Negotiation'
      ]
    },
    {
      icon: '📜',
      title: 'Property & Civil Disputes',
      description: 'Resolving property, land, and civil disputes with professional litigation strategies tailored to Indian laws.',
      bullets: [
        'Property Ownership & Transfer Issues',
        'Dowry & Inheritance Disputes',
        'Civil Litigation',
        'Breach of Contract',
        'Family Property Disputes',
        'Court Representation'
      ]
    }
  ];

  process = [
    { step: '01', title: 'Consultation', desc: 'Discuss your case with Adv. Rajesh Ganpat Bane to understand your legal options.' },
    { step: '02', title: 'Case Assessment',  desc: 'We evaluate facts, evidence, and applicable laws to devise a tailored strategy.' },
    { step: '03', title: 'Legal Representation', desc: 'Aggressive and professional advocacy in courts, tribunals, or negotiations.' },
    { step: '04', title: 'Resolution & Follow-Up', desc: 'Ensure the best possible outcome and provide ongoing legal guidance after case closure.' }
  ];
}
