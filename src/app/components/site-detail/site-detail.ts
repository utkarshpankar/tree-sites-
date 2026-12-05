
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SitesService } from '../../services/sites';
import { Site } from '../../models/site';

@Component({
  selector: 'app-site-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './site-detail.html'
})
export class SiteDetail {

  site?: Site;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: SitesService
  ) {
    this.loadSite();
  }

  async loadSite() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    try {
      this.site = await this.service.getById(id);
    } catch {
      this.site = undefined;
    } finally {
      this.loading = false;
    }

  }

  goBack() {
    this.router.navigate(['/sites']);
  }

}
