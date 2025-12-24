import { Component,OnInit ,Inject} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Heroe } from '../../interfaces/heroes.interface';


@Component({
  selector: 'app-confirmar',
  templateUrl: './confirmar.component.html',
  styles: [
  ]
})
export class ConfirmarComponent  implements OnInit {

  constructor(
    private dialogref: MatDialogRef<ConfirmarComponent>,
    @Inject(MAT_DIALOG_DATA) public data : Heroe){}
  ngOnInit(): void {
    
  }

  //metodo para borrar
  borrar(){
    this.dialogref.close();
  }
  //metodo para cancelar
  cerrar(){
    this.dialogref.close();

  }
}
