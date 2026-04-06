import { Component, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = signal(false);
  isSubmitted  = signal(false);
  submitError  = signal('');

  practiceAreas = [
    'Corporate Law',
    'Criminal Defense',
    'Family Law',
    'Estate Planning',
    'Civil Litigation',
    'Real Estate Law',
    'Other / Not Sure'
  ];

  contactDetails = [
    { icon: '📍', label: 'Office',  value: 'Shreenath Residency No.1, Shop No. 3, \nJaideep Nagar,Nahur(E),Mumbai-400042' },
    { icon: '📞', label: 'Phone',   value: '+91 8655402909',           href: 'tel:+918655402909' },
    { icon: '✉️',  label: 'Email',  value: 'rajesh20bane@gmail.com',       href: 'mailto:rajesh20bane@gmail.com' },
    { icon: '🕐', label: 'Hours',   value: 'Mon–Fri: 9:00 AM – 6:00 PM', href: null }
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name:         ['', [Validators.required, Validators.minLength(2)]],
      email:        ['', [Validators.required, Validators.email]],
      phone:        ['', [Validators.pattern(/^[\d\s\-\+\(\)]{7,15}$/)]],
      practiceArea: ['', Validators.required],
      message:      ['', [Validators.required, Validators.minLength(20)]],
      botcheck:     ['']  // hidden honeypot field for spam protection
    });
  }

  // Convenience getters for template access
  get name()         { return this.contactForm.get('name')!; }
  get email()        { return this.contactForm.get('email')!; }
  get phone()        { return this.contactForm.get('phone')!; }
  get practiceArea() { return this.contactForm.get('practiceArea')!; }
  get message()      { return this.contactForm.get('message')!; }

  isInvalid(control: AbstractControl): boolean {
    return control.invalid && (control.dirty || control.touched);
  }

  getError(control: AbstractControl, field: string): string {
    if (!this.isInvalid(control)) return '';

    const errors = control.errors;
    if (!errors) return '';

    if (errors['required'])   return `${field} is required.`;
    if (errors['email'])      return 'Please enter a valid email address.';
    if (errors['minlength'])  {
      const min = errors['minlength'].requiredLength;
      return `${field} must be at least ${min} characters.`;
    }
    if (errors['pattern'])    return 'Please enter a valid phone number.';
    return 'Invalid input.';
  }

  async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set('');

    try {
      const formData = this.contactForm.value;

      // Web3Forms payload
      const payload = {
        access_key: '1cea3555-eb1b-41a2-980e-438b408911df',  // replace with your key
        subject: 'New Contact Form Submission',
        sender_name: formData.name,
        sender_email: formData.email,
        phone: formData.phone,
        practice_area: formData.practiceArea,
        message: formData.message,
        botcheck: formData.botcheck
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result.success) {
        this.isSubmitted.set(true);
        this.contactForm.reset();
      } else {
        throw new Error(result.message || 'Submission failed');
      }

    } catch (err: any) {
      console.error(err);
      this.submitError.set('Something went wrong. Please try again or call us directly.');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  resetForm(): void {
    this.isSubmitted.set(false);
    this.contactForm.reset();
  }
}