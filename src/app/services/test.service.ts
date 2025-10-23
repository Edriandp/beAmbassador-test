import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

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
}