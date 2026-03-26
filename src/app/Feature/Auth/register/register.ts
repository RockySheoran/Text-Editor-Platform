import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { ValidationError } from '@angular/forms/signals';
import { matchPasswordValidator } from './Validator/match-password.validator';
import { strongPasswordValidator } from './Validator/strong-password.validator';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  fb = inject(FormBuilder);

  form = this.fb.group({

    fullName: ['', [Validators.required, Validators.maxLength(50), Validators.minLength(5)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(50), strongPasswordValidator]],
    confirmPassword: ['', [Validators.required]]
  },
    {
      Validators: matchPasswordValidator

    })

    // Shorthand getters for template
    get f() { return this.form.controls; }
    

    onSubmit(){

    }

  
    
    
    
    validatePassword(): string | null {
      let password = this.form.get('password')?.value;
      if (!password) return 'Password is required.';
      if (password.length < 8) return 'Password must be at least 8 characters.';
      if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter.';
      if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter.';
      if (!/[0-9]/.test(password)) return 'Password must contain at least one number.';
      if (!/[!@#$%^&*]/.test(password)) return 'Password must contain at least one special character (!@#$%^&*).';
      return null;
    }
}

