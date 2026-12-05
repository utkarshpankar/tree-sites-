import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { SitesService } from './sites';

describe('SitesService', () => {
  let service: SitesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });
    service = TestBed.inject(SitesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
