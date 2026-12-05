import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { SiteDetail } from './site-detail';

describe('SiteDetail', () => {
  let component: SiteDetail;
  let fixture: ComponentFixture<SiteDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteDetail],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
