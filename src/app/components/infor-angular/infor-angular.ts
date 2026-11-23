import { Component, signal } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-infor-angular',
  styleUrl: './infor-angular.scss',
  templateUrl: './infor-angular.html',
})
export class InforAngular {
   protected readonly title = signal('webview-app');
}
