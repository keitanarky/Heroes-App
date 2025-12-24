import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { PrimeIcons } from 'primeng/api';

@Component({
  selector: 'app-error-page',
  templateUrl: './error-page.component.html',
  styles: [
  ]
})
export class ErrorPageComponent implements OnInit  {

 menu : MenuItem[] =[];
 

 constructor(
    
 ){}
   
 ngOnInit() : void {
  this.menu = [
    {
        label: 'Inicio',
        icon: 'pi pi-fw pi-home',
        items: [
            {
                        label:'Login',
                        icon: 'pi pi-chevron-right',
                        routerLink: 'login'
            },
            {
                label: 'Registro',
                icon: 'pi pi-history',
                routerLink: 'registro'
            },
            {
                separator: true
            }
        ]
    },
    {
        label: 'Opciones',
        icon: 'pi pi-fw pi-pencil',
        items: [
            {
                label: 'Ver listado',
                icon: 'pi pi-pi pi-list',
                routerLink : 'listado'
            }
        ]
    },
    {
        label: 'Usuarios',
        icon: 'pi pi-fw pi-user',
        items: [
            {
                label: 'Agregar',
                icon: 'pi pi-fw pi-user-plus'
            },
            {
                label: 'Editar ID',
                icon: 'pi pi-fw pi-user-minus'
            },
            {
                label: 'Buscar',
                icon: 'pi pi-fw pi-users',
            
            },

            {
                label: 'Ir a heroe',
                icon :'pi pi-user',
                routerLink: '/heroes/heroe'
            }
        ]
    },
    {
        label: 'Eventos',
        icon: 'pi pi-fw pi-calendar',
        items: [
            
            {
                label: 'Ver eventos',
                icon: 'pi pi-fw pi-calendar-times',
                items: [
                    {
                        label: 'Remover',
                        icon: 'pi pi-fw pi-calendar-minus'
                    }
                ]
            }
        ]
    },
    {
        label: 'Salir',
        icon: 'pi pi-fw pi-power-off'
    }
    ];
  }
}
