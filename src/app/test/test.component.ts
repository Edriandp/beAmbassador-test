import { Component, signal } from '@angular/core';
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
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatCardModule,
    TranslocoModule
  ],
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.scss']
})
export class TestComponent {
  form: FormGroup;               // formulario reactivo
  lang = signal('');             // idioma actual
  sent = signal(false);          // indica si se intentó enviar
  hideDesc = signal(true);       // controla visibilidad del campo descripción
  response = signal<any | null>(null); // guarda la última respuesta de la API

  constructor(
    private fb: FormBuilder,
    private api: TestService,
    private snackBar: MatSnackBar,
    private translate: TranslocoService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
    });

    this.lang.set(this.translate.getActiveLang());
  }

  /** Alternar idioma entre español e inglés */
  toggleLang() {
    const next = this.lang() === 'es' ? 'en' : 'es';
    this.translate.setActiveLang(next);
    this.lang.set(next);
  }

  /** Mostrar u ocultar descripción */
  toggleDesc() {
    this.hideDesc.update(v => !v);
  }

  /** Enviar formulario a la API */
  sendForm() {
    this.sent.set(true);

    if (this.form.invalid) {
      this.snackBar.open('Completa todos los campos.', 'Cerrar', { duration: 2500 });
      return;
    }

    const data = this.form.getRawValue();

    this.api.sendRequest(data).subscribe({
      next: (res) => {
        this.response.set(res);
        this.snackBar.open('Formulario enviado con éxito.', 'Cerrar', { duration: 2500 });
      },
      error: () => {
        this.snackBar.open('Error al enviar el formulario.', 'Cerrar', { duration: 2500 });
      }
    });
  }
}
