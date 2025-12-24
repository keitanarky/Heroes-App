import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroment } from 'environments/environment.prod';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';

import { Auth } from '../interfaces/auth.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAuthenticated() {
    throw new Error('Method not implemented.');
  }
  private baseUrl : string = enviroment.BaseUrl
  private _auth :Auth | undefined;

  constructor(
    private http : HttpClient
    
  ) { }

  verificarAutentificacion(): Observable<Boolean>  {
   
    if(!localStorage.getItem('token')){
      return of(false);
    }


    return this.http.get<Auth>(`${this.baseUrl}/usuarios/1`)
    .pipe(
      map(auth => {
        this._auth = auth;
        return true;
      })
    );

  }

  get auth(): Auth{
    return {...this._auth!}
  }
  
    login(){
      return this.http.get<Auth>(`${this.baseUrl}/usuarios/1`)
      .pipe(
        tap( auth => this._auth = auth),
        tap( auth => localStorage.setItem('token', auth.id))
      );
    }

  /*   logout(){
      this._auth=undefined;
    } */
}
