import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {

  navigateToInformation() {
    window.location.href = '/infor-angular';
  }

  navigateToFirstComponent() {
    window.location.href = '/first-component';
  }
}
