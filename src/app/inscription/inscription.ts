import { Component } from '@angular/core';

@Component({
  selector: 'inscription',
  standalone: false,
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  submit(login: any) {
    console.log('Form submitted', login);
  }
}
