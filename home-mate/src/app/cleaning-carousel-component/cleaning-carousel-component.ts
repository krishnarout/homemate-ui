import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { Services } from '../services';
import { Service, Subcategory } from '../models/service.model';
import { Router } from '@angular/router';


interface CarouselItem {
  title: string;
  price: number;
  duration: string;
  rating: string;
  img: string;
  subCategorySlug: string; 
  serviceName:string;
}


@Component({
  selector: 'app-cleaning-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cleaning-carousel-component.html',
  styleUrls: ['./cleaning-carousel-component.css'],
})
export class CleaningCarouselComponent {
  @ViewChild('carousel', { static: true }) carousel!: ElementRef<HTMLDivElement>;
services: Service[] = [];
carouselData: CarouselItem[] = [];
carouselData1: CarouselItem[] = [];
  constructor(private service:Services,private router: Router) {}
  slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-');
}

  
ngOnInit(): void {
  this.service.getServices().subscribe(res => {
    this.services = res.data;
    const cleaningService = this.services.find(
      service => service.serviceKey === 'services-cleaning'
    );

      const cookingService = this.services.find(
      service => service.serviceKey === 'services-cook'
    );

    this.carouselData = cleaningService
      ? cleaningService.subcategories.map(sub => ({
          title: sub.name,
          price: sub.price,
          rating: sub.rating,
          img: sub.img,
          duration:sub.duration,
          serviceName:sub.name,  
          subCategorySlug: this.slugify(sub.name)

        }))
      : [];
  

      this.carouselData1 = cookingService
      ? cookingService.subcategories.map(sub => ({
          title: sub.name,
          price: sub.price,
          rating: sub.rating,
          img: sub.img,
          duration:sub.duration,
          serviceName:sub.name,  
          subCategorySlug: this.slugify(sub.name)

        }))
      : [];
  });
}



openService(item: CarouselItem) {
  this.router.navigate([
    '/services',
    item.serviceName,
    item.subCategorySlug
  ]);
}

  scrollRight() {
    const container = this.carousel.nativeElement;
    container.scrollBy({ left: 300, behavior: 'smooth' });
  }
}


