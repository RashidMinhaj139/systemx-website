import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent {

  showForm = false;
  successMessage = false;

  openForm() {
    this.showForm = true;
    this.successMessage = false;
  }

  closeForm() {
    this.showForm = false;
  }

  sendMessage() {
    this.successMessage = true;

    setTimeout(() => {
      this.successMessage = false;
      this.showForm = false;
    }, 2000);
  }

  // 🚀 SCROLL TO TOP FUNCTION
  goHome() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}