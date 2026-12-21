import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-first-component',
  styleUrl: './first-component.scss',
  templateUrl: './first-component.html',
})
export class FirstComponent {
  name: string = 'Luiz Paulo';
  Surname: string = '';

  getName(): string {
    return this.name;
  }
}
