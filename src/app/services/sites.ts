
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Site } from '../models/site';

@Injectable({
  providedIn: 'root'
})
export class SitesService {

  private url = 'http://localhost:3000/sites';

  constructor(private http: HttpClient) {}

  getAll(): Promise<Site[]> {
    return firstValueFrom(this.http.get<Site[]>(this.url));
  }

  getById(id: number): Promise<Site> {
    return firstValueFrom(this.http.get<Site>(`${this.url}/${id}`));
  }

  create(site: Omit<Site, 'id'>): Promise<Site> {
    return firstValueFrom(this.http.post<Site>(this.url, site));
  }

  update(site: Site): Promise<Site> {
    return firstValueFrom(this.http.put<Site>(`${this.url}/${site.id}`, site));
  }

  delete(id: number): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }

}
