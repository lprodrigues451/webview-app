import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-first-component',
  styleUrl: './first-component.scss',
  templateUrl: './first-component.html',
})
export class FirstComponent {
  name = 'Luiz Paulo';
  Surname = '';

  getName(): string {
    return this.name;
  }
}
