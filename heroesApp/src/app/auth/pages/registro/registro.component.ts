import { Component,OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styles: [
  ]
})
export class RegistroComponent  implements OnInit {
  constructor(
    private dialogref: MatDialogRef<RegistroComponent>,
    

  ){}

  ngOnInit(): void {
    
  }
  cerrar(){
    this.dialogref.close();

  }

  
}
