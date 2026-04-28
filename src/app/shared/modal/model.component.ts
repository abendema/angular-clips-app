import { Component, inject, input, viewChild, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { ModelService } from '../../services/modal.service';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
  // providers: [ModelService],
})
export class ModelComponent implements AfterViewInit, OnDestroy{
  modal = inject(ModelService);

  id = input.required<string>();
  dialog = viewChild.required<ElementRef<HTMLDialogElement>>('baseDialog');

  ngAfterViewInit() {
    this.modal.register(this.id(), this.dialog().nativeElement) 
  }

  ngOnDestroy() {
    this.modal.unregister(this.id());
  }
  
}
