import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtabComponent } from './ptab.component';

describe('PtabComponent', () => {
  let component: PtabComponent;
  let fixture: ComponentFixture<PtabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PtabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PtabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
