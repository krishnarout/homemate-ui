import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CleaningCarouselComponent } from './cleaning-carousel-component';

describe('CleaningCarouselComponent', () => {
  let component: CleaningCarouselComponent;
  let fixture: ComponentFixture<CleaningCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CleaningCarouselComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CleaningCarouselComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
