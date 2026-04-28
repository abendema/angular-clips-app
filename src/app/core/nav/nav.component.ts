import { Component, inject } from '@angular/core';
import { ModelService } from '../../services/modal.service';

@Component({
  selector: 'app-nav',
  imports: [],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
})
export class NavComponent {
  modal = inject(ModelService);

  openModal($event: Event){
    $event.preventDefault(); // stops the browser from executing anchor default behavior (jumping to top via href="#")

    this.modal.toggle('auth');
  }

}
