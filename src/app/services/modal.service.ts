import { Injectable, signal } from '@angular/core';

interface IModal{
  id: string;
  element: HTMLDialogElement;
}

@Injectable({
  providedIn: 'root',
})
export class ModelService {
  private modals = signal<IModal[]>([]);

  register(id: string, element: HTMLDialogElement){
    this.modals.set([
      ...this.modals(), // Keep all existing modals
      {id, element}, // and add this new one.
    ]);
  }

  unregister(id: string){
    this.modals.set(this.modals().filter((element) => element.id !== id));
  }

  // close modal if open or open it if closed 
  toggle(id: string){
    const modal = this.modals().find((item) => item.id === id);

    if(!modal){
      return;
    }

    if(modal.element.open){
      modal.element.close();
    } else{
      modal.element.showModal();
    }

  }
  
}
