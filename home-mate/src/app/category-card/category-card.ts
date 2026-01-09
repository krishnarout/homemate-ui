import { CommonModule } from '@angular/common';
import { Component,Input, Output,EventEmitter  } from '@angular/core';

@Component({
  selector: 'app-category-card',
  standalone: true,
   imports: [CommonModule],
  templateUrl: './category-card.html',
  styleUrl: './category-card.css',
})
export class CategoryCard {
    @Input() title!: string;
  @Input() icon!: string;

  @Output() cardClick = new EventEmitter<string>();

  openPopup() {
    this.cardClick.emit(this.title);
  }

}
