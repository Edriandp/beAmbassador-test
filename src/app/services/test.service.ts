import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface TestData {
  name: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class TestService {
  private readonly apiUrl = 'https://api.be-ambassador.com/api/developers/test';
  private readonly appKey = '73e162fb-0d71-4225-b039-9baa8a0308e4';

  constructor(private http: HttpClient) {}

  /** Genera un identificador único (ApiKey) */
  private generateApiKey(): string {
    if ('randomUUID' in crypto) return crypto.randomUUID();
    const s4 = () => Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1);
    return `${s4()}${s4()}-${s4()}-${s4()}-${s4()}-${s4()}${s4()}${s4()}`;
  }

  /**
   * Envía los datos a la API y descarga la respuesta como apirequest.json
   */
  sendRequest(data: TestData): Observable<any> {
    const headers = new HttpHeaders({
      'ApiKey': this.generateApiKey(),
      'AppKey': this.appKey
    });

    return this.http.post(this.apiUrl, data, { headers }).pipe(
      tap((res: any) => {
        const blob = new Blob([JSON.stringify(res, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'apirequest.json';
        link.click();
        URL.revokeObjectURL(link.href);
      })
    );
  }
}
