import { Component } from '@angular/core';
import { ImageGrid } from '../image-grid/image-grid';
import { CommonModule } from '@angular/common';
import { CategoryCard } from '../category-card/category-card';
import { Services } from '../services';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CategoryCard, ImageGrid],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  showPopup = false;
  selectedCategory = '';
  data:any=[];
  constructor(private service:Services) {}

 ngOnInit(): void {
    this.service.getServices().subscribe(response => {
      this.data = response.data;
    });
  }
 


}
