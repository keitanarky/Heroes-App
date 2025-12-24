import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs/operators';

import { Heroe } from '../../interfaces/heroes.interface';
import { publisher } from '../../interfaces/heroes.interface';
import { HeroesService } from '../../services/heroes.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmarComponent } from '../../components/confirmar/confirmar.component';

@Component({
  selector: 'app-agregar',
  templateUrl: './agregar.component.html',
  styles: [`
   img{
    width:100%;
    border-radius:5px;
   }


  `]
})
export class AgregarComponent implements OnInit {
  heroe: Heroe = {
    superhero: '',
    alter_ego: '',
    characters: '',
    first_appearance: '',
    publisher: publisher.DCComics,
    alt_img: ''
  }


  constructor(
    private heroeService: HeroesService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    private matdialog: MatDialog

  ) { }

  ngOnInit(): void {

    if (!this.router.url.includes('editar')) {
      return;
    }

    this.activatedRoute.params
      .pipe(
        switchMap(({ id }) => this.heroeService.getHeroesById(id))
      )

      .subscribe(heroe => this.heroe = heroe);
  }


  publisher = [
    {
      id: 'Dc Comics',
      desc: 'Dc - Comics'
    },
    {
      id: 'Marvel Comics',
      desc: 'Marvel - Comics'
    }
  ]

  guardar() {
    if (this.heroe.superhero.trim().length === 0) {
      return;
    }

    if (this.heroe.id) {
      //actualizarlo
      this.heroeService.actualizarrHeroe(this.heroe)
        .subscribe(heroe => this.mostarSnakBar('Registro actualizado'))

    } else {
      //crear
      this.heroeService.agregarHeroe(this.heroe)
        .subscribe(heroe => {
          this.router.navigate(['/heroes/editar', heroe.id]);
          this.mostarSnakBar('Registro Creado')
        })
    }
  }

  borrarHeroe() {

    const mensajito = this.matdialog.open(ConfirmarComponent, {
      width: '250px',
      data: this.heroe
    });
    //mandando mensaje
    mensajito.afterClosed().subscribe(
      (result) => {
        if (result) {

          //si resultado existe
          this.heroeService.borrarHeroe(this.heroe.id!)
            .subscribe(resp => {
              this.router.navigate(['/heroes/']);
            });
        }
      }
    )
  }

  mostarSnakBar(mensaje: string) {
    this.snackBar.open(mensaje, 'OK', {

      duration: 2500
    });
  }
}
