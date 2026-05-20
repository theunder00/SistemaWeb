import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Student {
  evaluarEstudiante(
    matricula: string,
    promedio: number,
    cantidadCursos: number,
    nombre: string,
    apellido: string,
    codigo: string,
  ) {
    let estado = '';
    let beneficio = '';
    let observacion = '';

    switch (matricula) {
      case 'regular':
        if (promedio >= 14) {
          estado = 'Matrícula aprobada';

          if (cantidadCursos === 0) {
            beneficio = 'Acceso a talleres gratuitos';
          }
        } else {
          estado = 'Matrícula observada';
        }

        break;

      case 'becado':
        if (promedio >= 16) {
          estado = 'Beca renovada';

          if (cantidadCursos === 0) {
            beneficio = 'Exoneración de materiales';
          }
        } else {
          estado = 'Pérdida de beca';
        }

        break;

      case 'trasladoexterno':
        if (promedio >= 15) {
          estado = 'Traslado aprobado';

          if (cantidadCursos < 2) {
            beneficio = 'Convalidación automática parcial';
          }
        } else {
          estado = 'Traslado en evaluación';
        }

        break;
    }

    // VALIDACIÓN GENERAL
    if (cantidadCursos > 3) {
      observacion = 'El estudiante deberá asistir a nivelación académica';

      if (promedio < 10) {
        observacion += ' | El estudiante se encuentra en riesgo de suspensión académica';
      }
    }

    // RETORNAMOS LOS DATOS
    return {
      estado,
      beneficio,
      observacion,
      apellido,
      nombre,
      codigo,
    };
  }
}
