import {Injectable, signal} from '@angular/core';
import {SavedPassword} from '../interfaces/history-password.interface';

const STORAGE_KEY = 'password_history';

@Injectable({ providedIn: 'root' })
export class PasswordHistoryService {
  public history = signal<SavedPassword[]>(this.loadFromStorage());

  public addPassword(password: string): void {
    this.history.update(history => [
      {
        value: password,
        strength: this.getPasswordReliability(password),
        date: new Date()
      },
      ...history
    ]);

    this.saveToStorage();
  }

  private getPasswordReliability(password: string): 'Low' | 'Medium' | 'High' {
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    if (password.length >= 12 && hasUpper && hasNumber && hasSpecial) return 'High';
    if (password.length >= 8) return 'Medium';

    return 'Low';
  }

  private saveToStorage(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.history()));
  }

  private loadFromStorage(): SavedPassword[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];

      return JSON.parse(stored).map((item: any) => ({
        value: item.value,
        strength: item.strength,
        date: new Date(item.date)
      }));
    } catch (error) {
      alert('Не вдалося завантажити історію паролів. Дані можуть бути пошкоджені.');
      return [];
    }
  }
}
