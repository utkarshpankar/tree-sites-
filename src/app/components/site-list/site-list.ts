
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SitesService } from '../../services/sites';
import { Site } from '../../models/site';
import { interval, Subject, takeUntil, tap, map } from 'rxjs';

@Component({
  selector: 'app-site-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './site-list.html'
})
export class SiteList implements OnDestroy {

  sites: Site[] = [];
  searchText = '';
  loading = true;
  error = '';
  seconds = 0;

  destroy$ = new Subject<void>();

  constructor(private service: SitesService) {
    this.loadSites();
  }

  async loadSites() {

    try {
      this.sites = await this.service.getAll();

      interval(1000).pipe(
        tap(value => console.log(value)),
        map(value => value + 1),
        takeUntil(this.destroy$)
      ).subscribe(value => {
        this.seconds = value;
      });

    } catch {
      this.error = 'Could not load sites. Is the server running?';
    } finally {
      this.loading = false;
    }

  }

  get filteredSites() {
    return this.sites.filter(site =>
      site.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  async deleteSite(site: Site) {

    if (confirm(`Delete ${site.name}?`)) {

      try {
        await this.service.delete(site.id);

        this.sites = this.sites.filter(item =>
          item.id !== site.id
        );

      } catch {
        alert('Could not delete. Try again.');
      }

    }

  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
