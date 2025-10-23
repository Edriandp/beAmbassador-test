import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
export interface TestPayload {
  name: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class TestService {
  private readonly url = 'https://api.be-ambassador.com/api/developers/test';
  private readonly appKey = '73e162fb-0d71-4225-b039-9baa8a0308e4';

  constructor(private http: HttpClient) {}

  /** Genera GUID (ApiKey) */
  private guid(): string {
    if ('randomUUID' in crypto) return crypto.randomUUID();
    const s4 = () => Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1);
    return `${s4()}${s4()}-${s4()}-${s4()}-${s4()}-${s4()}${s4()}${s4()}`;
  }
  /**
   * ServiceRequest: POST con headers y body.
   * Además descarga apirequest.json con la respuesta.
   */
  ServiceRequest(body: TestPayload): Observable<any> {
    const headers = new HttpHeaders({
      'ApiKey': this.guid(),
      'AppKey': this.appKey
    });

    return this.http.post(this.url, body, { headers }).pipe(
      tap((response: any) => {
        // Guardar respuesta como archivo apirequest.json
        const blob = new Blob([JSON.stringify(response, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'apirequest.json';
        a.click();
        URL.revokeObjectURL(a.href);
      })
    );
  }
}