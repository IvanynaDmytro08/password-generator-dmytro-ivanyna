import {Component, inject, signal} from '@angular/core';
import {FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {PasswordGeneratorService} from '../services/password-generation.service';
import {PasswordHistoryService} from '../services/password-history.service';
import {APP_ROUTES} from '../app.routes';

@Component({
  selector: 'app-password-generator',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './password-generator.component.html',
  styleUrls: ['./password-generator.component.scss']
})
export class PasswordGeneratorComponent {
  private formBuilder = inject(FormBuilder);
  private generatorService = inject(PasswordGeneratorService);
  private historyService = inject(PasswordHistoryService);
  private router = inject(Router)

  public generatedPassword = signal('');
  public isLoading = signal(false);
  public isCopied = signal(false);

  public generatePasswordForm = this.formBuilder.nonNullable.group({
    length: [12, [Validators.min(4), Validators.max(50)]],
    includeNumbers: [true],
    includeSymbols: [true]
  });

  public generatePassword(): void {
    this.isCopied.set(false);
    this.isLoading.set(true);

    const { length, includeNumbers, includeSymbols } = this.generatePasswordForm.getRawValue();

    this.generatorService.generatePassword(length, includeNumbers, includeSymbols).subscribe({
      next: (password) => {
        this.generatedPassword.set(password);
        this.isLoading.set(false);
        this.historyService.addPassword(password);
      },
      error: () => {
        this.generatedPassword.set('Помилка!');
        this.isLoading.set(false);
      }
    });
  }

  public copyPassword(): void {
    const passwordValue = this.generatedPassword();

    if (!passwordValue) return;

    navigator.clipboard.writeText(passwordValue).then(() => {
      this.isCopied.set(true);
      setTimeout(() => this.isCopied.set(false), 2000);
    });
  }

  public navigateToHistory(): void {
    this.router.navigate([APP_ROUTES.HISTORY_PASSWORD]);
  }

  public navigateToHomePage(): void {
    this.router.navigate([APP_ROUTES.HOME]);
  }
}
