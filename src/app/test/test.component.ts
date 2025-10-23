import { Component, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TestService } from '../services/test.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { TranslocoService, TranslocoModule } from '@jsverse/transloco';

@Component({
  standalone: true,
  selector: 'app-test',
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatIconModule, MatSnackBarModule, MatCardModule, TranslocoModule
  ],
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.scss']
})
export class TestComponent {
  form: FormGroup;
  lang = signal<string>(''); //lenguaje activo
  submitted = signal(false); // Indica si el formulario ha sido enviado
  hideDesc = signal(true); // Controla visibilidad descripción
  lastResponse = signal<any | null>(null); // Última respuesta del servicio

  constructor(
    private fb: FormBuilder,
    private svc: TestService,
    private snack: MatSnackBar,
    private transloco: TranslocoService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.lang.set(this.transloco.getActiveLang());
  }
  
  //boton para cambiar idioma
  toggleLang() {
    const newLang = this.lang() === 'es' ? 'en' : 'es';
    this.transloco.setActiveLang(newLang);
    this.lang.set(newLang);
  }

  //Actualizar estado visibilidad descripción
  toggleHideDesc() { this.hideDesc.update(v => !v); }

  ComponentRequest() {
    this.submitted.set(true);
    // Validar formulario
    if (this.form.invalid) {
      this.snack.open('Hay errores en el formulario.', 'Cerrar', { duration: 2500 });
      return;
    }
    //Se construye el objeto con valores del formulario
    const payload = this.form.getRawValue(); // name, description
    //llamada al servicio
    this.svc.ServiceRequest(payload).subscribe({
      next: (res) => {
        this.lastResponse.set(res);
        this.snack.open('Tu formulario ha sido enviado con éxito', 'Cerrar', { duration: 2500 });
      },
      error: () => {
        this.snack.open('Error al enviar el formulario', 'Cerrar', { duration: 2500 });
      }
    });
  }
}
