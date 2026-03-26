import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function strongPasswordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = control.value || '';
    if (!val) return null;
    const errors: any = {};
    if (!/[A-Z]/.test(val)) errors['noUppercase'] = true;
    if (!/[0-9]/.test(val)) errors['noNumber']    = true;
    if (!/[!@#$%^&*]/.test(val)) errors['noSymbol'] = true;
    return Object.keys(errors).length ? errors : null;
  };
}