import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Service, Subcategory } from '../models/service.model';
import { Services } from '../services';

@Component({
  selector: 'app-service-listing',
  imports: [],
  templateUrl: './service-listing.html',
  styleUrl: './service-listing.css',
})
export class ServiceListing implements OnInit  {
  categoryKey!: string;
subcategorySlug!: string;
serviceq!: Service;
subcategory!: Subcategory;

  constructor(private route: ActivatedRoute,private service:Services) {}

  ngOnInit() {
   this.categoryKey = this.route.snapshot.paramMap.get('category')!;
  this.subcategorySlug = this.route.snapshot.paramMap.get('subcategory')!;

  this.service.getServices().subscribe(res => {
    this.serviceq = res.data.find(
      s => s.serviceKey === this.categoryKey
    )!;

    // this.subcategory = this.service.subcategories.find(
    //   sub => this.slugify(sub.name) === this.subcategorySlug
    // )!;
  });
    
  }

}
