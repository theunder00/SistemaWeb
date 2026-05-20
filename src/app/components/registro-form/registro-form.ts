import { Component } from '@angular/core';
import { Student } from '../../services/student';
import { FormGroup, FormControl, ReactiveFormsModule, Validator, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-form.html',
  styleUrl: './registro-form.css',
})
export class RegistroForm {
  resultado: any = null;

  formulario = new FormGroup({
    txtcodigo: new FormControl('', Validators.required),
    txtapellido: new FormControl('', Validators.required),
    txtname: new FormControl('', Validators.required),
    txtcarrera: new FormControl('', Validators.required),
    txtpromedio: new FormControl(0, [Validators.required, Validators.min(0), Validators.max(20)]),
    txtcantidadCursos: new FormControl(0, [Validators.required, Validators.min(0)]),
    txttipoMatricula: new FormControl('', Validators.required),
  });

  //constructor
  constructor(private serviceStudent: Student) {}

  calcular() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const matricula = this.formulario.value.txttipoMatricula ?? '';
    const codigo = this.formulario.value.txtcodigo ?? '';
    const nombre = this.formulario.value.txtname ?? '';
    const apellido = this.formulario.value.txtapellido ?? '';
    const promedio = Number(this.formulario.value.txtpromedio);
    const cantidadCursos = Number(this.formulario.value.txtcantidadCursos);

    // LLAMAMOS AL SERVICE
    this.resultado = this.serviceStudent.evaluarEstudiante(
      matricula,
      promedio,
      cantidadCursos,
      nombre,
      apellido,
      codigo,
    );
    this.formulario.reset();
  }
}
