import { Component, contentChildren, AfterContentInit } from '@angular/core';
import { TabComponent } from '../tab/tab.component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-tabs-container',
  imports: [NgClass],
  templateUrl: './tabs-container.component.html',
  styleUrl: './tabs-container.component.css',
})
export class TabsContainerComponent implements AfterContentInit {
  tabs = contentChildren(TabComponent);

  ngAfterContentInit() {
    const activeTab = this.tabs().find((tab) => tab.active());

    if(!activeTab){
      this.selectTab(this.tabs()[0]);
    }
  }

  selectTab(tab: TabComponent){
    this.tabs().forEach((tab) => tab.active.set(false));

    tab.active.set(true);

    return false; // this stops the browser from executing anchor default behavior (redirect page via href="#") 
  }

  getTabClasses(tab: TabComponent){
    return{
      'hover:text-indigo-400': !tab.active(),
      'hover:text-white text-white bg-indigo-400': tab.active()
    };
  }
  
}
