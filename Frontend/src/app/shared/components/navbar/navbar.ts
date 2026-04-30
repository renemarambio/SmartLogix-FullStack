import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {

  @Input() isLogged: boolean = false;
  @Input() email: string | null = null;
  @Input() cartCount: number = 0;

  @Output() login = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
}