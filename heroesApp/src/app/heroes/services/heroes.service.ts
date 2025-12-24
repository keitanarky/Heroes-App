import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs/internal/Observable';
import { Heroe } from '../interfaces/heroes.interface';

@Injectable({
  providedIn: 'root'
})
export class HeroesService {

  private BaseUrl = environment.BaseUrl;

  constructor( private http : HttpClient) { }

  getHeroes(){
    return this.http.get<Heroe[]>(`${this.BaseUrl}/heroes`);
  }

  getHeroesById(id:string):Observable<Heroe>{
    return this.http.get<Heroe>(`${this.BaseUrl}/heroes/${id}`)
  }

  getSugerencias(termino : string) : Observable<Heroe[]>{
    return this.http.get<Heroe[]>(`${this.BaseUrl}/heroes?q-${termino}&_limit=6`) 
  
  }

  agregarHeroe(heroe:Heroe):Observable<Heroe>{
    return this.http.post<Heroe>(`${this.BaseUrl}/heroes`,heroe);

  }

  actualizarrHeroe(heroe:Heroe):Observable<Heroe>{
    return this.http.put<Heroe>(`${this.BaseUrl}/heroes/${heroe.id}`,heroe);

  }

  borrarHeroe(id:string):Observable<any>{
    return this.http.delete<any>(`${this.BaseUrl}/heroes/${id}`,);

  }
}
