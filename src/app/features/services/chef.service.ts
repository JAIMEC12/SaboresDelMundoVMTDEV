import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment/environment';
import { Chef } from '../interfaces/chef.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class ChefService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);

  getChefs(): Observable<Chef[]> {
    return this.http.get<Chef[]>(`${this.apiUrl}/chefs`);
  }

  getChefById(id: string): Observable<Chef> {
    return this.http.get<Chef>(`${this.apiUrl}/chefs/${id}`);
  }

  addChef(chef: Partial<Chef>): Observable<Chef> {
    return this.http.post<Chef>(`${this.apiUrl}/chefs`, chef);
  }

  updateChef(id: string, chef: Partial<Chef>): Observable<Chef> {
    return this.http.put<Chef>(`${this.apiUrl}/chefs/${id}`, chef);
  }

  deleteChef(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/chefs/${id}`);
  }
}
