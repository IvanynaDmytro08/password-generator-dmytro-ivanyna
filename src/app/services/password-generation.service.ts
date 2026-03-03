import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, delay } from 'rxjs/operators';
import { ResponsePassword } from '../interfaces/response-password.interface';
import {environment} from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PasswordGeneratorService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.api-ninjas.com/v1/passwordgenerator';
  private apiKey = environment.apiKey;

  public generatePassword(length: number, includeNumbers: boolean, includeSymbols: boolean): Observable<string> {
    if (includeNumbers && includeSymbols) {
      return this.callApi(length, includeNumbers, includeSymbols);
    } else {
      const localPassword = this.generateLocal(length, includeNumbers, includeSymbols);
      return of(localPassword).pipe(delay(300));
    }
  }

  private callApi(length: number, excludeNumbers: boolean, excludeSpecialChars: boolean): Observable<string> {
    const headers = new HttpHeaders({ 'X-Api-Key': this.apiKey });
    const params = new HttpParams()
      .set('length', length.toString())
      .set('exclude_numbers', (!excludeNumbers).toString())
      .set('exclude_special_chars', (!excludeSpecialChars).toString());

    return this.http.get<ResponsePassword>(this.apiUrl, { headers, params }).pipe(
      map(response => {
        return response.random_password;
      }),
      catchError(() => {
        const fallbackPassword = this.generateLocal(length, excludeNumbers, excludeSpecialChars);
        return of(fallbackPassword).pipe(delay(200));
      })
    );
  }

  private generateLocal(length: number, numbers: boolean, symbols: boolean): string {
    let charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let password = '';

    if (numbers) charset += '0123456789';
    if (symbols) charset += '!@#$%^&*()_+';

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    return password;
  }
}
