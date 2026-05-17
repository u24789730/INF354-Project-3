import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
   standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class TabsPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
