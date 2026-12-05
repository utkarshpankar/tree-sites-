import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { SiteForm } from './site-form';

describe('SiteForm', () => {
  let component: SiteForm;
  let fixture: ComponentFixture<SiteForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteForm],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
