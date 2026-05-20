import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RegistroForm } from "./components/registro-form/registro-form";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RegistroForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('FormularioAdmision');
}
