import { Component, signal, OnInit, inject } from '@angular/core';
import { NavComponent } from './core/nav/nav.component';
import { AuthModelComponent } from './user/auth-modal/auth-modal.component';

@Component({
  selector: 'app-root',
  imports: [NavComponent, AuthModelComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {}
