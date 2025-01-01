import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isMenuOpen: boolean = false;
  isMenuIcon: boolean = false;
  isCancelOpen: boolean = false;

  
  OnMenuClick(): void {
    this.isMenuOpen = true; 
    this.isCancelOpen = true;
    this.isMenuIcon = false; 
    
  }

  
  OnCancelClick(): void {
    this.isMenuOpen = false;
    this.isCancelOpen = false;
    this.isMenuIcon=true; 
  }


  ngOnInit(): void {
    this.isMenuIcon = true;
  }
}
