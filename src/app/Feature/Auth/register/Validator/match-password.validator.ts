import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export const matchPasswordValidator: ValidatorFn = (control: AbstractControl):
  ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (confirmPassword && password && (password != confirmPassword)) {
    control.get('confirmPassword')?.setErrors({ matching: true });
    return { matching: true };
  } else {
    const confirmPasswordControl = control.get('confirmPassword');
    if (confirmPasswordControl && confirmPasswordControl.hasError('matching')) {
      confirmPasswordControl.setErrors(null);
    }
  }

  return null;


}