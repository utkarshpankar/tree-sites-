import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { SiteList } from './site-list';

describe('SiteList', () => {
  let component: SiteList;
  let fixture: ComponentFixture<SiteList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteList],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
