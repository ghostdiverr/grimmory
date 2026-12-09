import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {shareReplay} from 'rxjs/operators';
import {API_CONFIG} from '../../core/config/api-config';
import {TranslocoService} from '@jsverse/transloco';

export interface LanguageOption {
  code: string;
  name: string;
}

@Service()
export class LanguageService {
  private readonly http = inject(HttpClient);
  private readonly t = inject(TranslocoService);

  private readonly baseUrl = `${API_CONFIG.BASE_URL}/api/v1/languages`;

  private readonly cache = new Map<string, Observable<LanguageOption[]>>();

  getLanguages(): Observable<LanguageOption[]> {
    const lang = this.t.getActiveLang();
    const cached = this.cache.get(lang);
    if (cached) return cached;
    const request$ = this.http.get<LanguageOption[]>(`${this.baseUrl}?lang=${lang}`).pipe(
      shareReplay(1)
    );
    this.cache.set(lang, request$);
    return request$;
  }
}
