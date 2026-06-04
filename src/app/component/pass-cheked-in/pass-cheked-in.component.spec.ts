import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassChekedInComponent } from './pass-cheked-in.component';

describe('PassChekedInComponent', () => {
  let component: PassChekedInComponent;
  let fixture: ComponentFixture<PassChekedInComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassChekedInComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassChekedInComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
