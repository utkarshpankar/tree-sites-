
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormArray,
  FormControl,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { SitesService } from '../../services/sites';
import { Site } from '../../models/site';

@Component({
  selector: 'app-site-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './site-form.html'
})
export class SiteForm {

  isEdit = false;
  saving = false;
  error = '';
  siteId = 0;

  form: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: SitesService
  ) {

    this.form = this.fb.group({

      name: ['', [Validators.required, Validators.minLength(3)]],

      treesPlanted: [0, [Validators.required, Validators.min(0)]],

      contact: this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]]
      }),

      species: this.fb.array<FormControl<string>>([])

    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEdit = true;
      this.siteId = Number(id);
      this.loadSite();
    } else {
      this.addSpecies();
    }

  }

  get name() {
    return this.form.get('name');
  }

  get treesPlanted() {
    return this.form.get('treesPlanted');
  }

  get contact() {
    return this.form.get('contact');
  }

  get species(): FormArray {
    return this.form.get('species') as FormArray;
  }

  addSpecies() {
    this.species.push(
      this.fb.control('', {
        nonNullable: true,
        validators: Validators.required
      })
    );
  }

  removeSpecies(index: number) {
    this.species.removeAt(index);
  }

  async loadSite() {

    try {

      const site = await this.service.getById(this.siteId);

      this.species.clear();

      for (let item of site.species) {
        this.species.push(
          this.fb.control(item, {
            nonNullable: true,
            validators: Validators.required
          })
        );
      }

      this.form.patchValue({
        name: site.name,
        treesPlanted: site.treesPlanted,
        contact: {
          name: site.contact.name,
          email: site.contact.email
        }
      });

      this.name.disable();

    } catch {
      this.error = 'Site not found.';
    }

  }

  async save() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;

    try {

      const data = this.form.getRawValue();

      const siteData = {
        name: data.name,
        treesPlanted: Number(data.treesPlanted),
        contact: data.contact,
        species: data.species
      };

      if (this.isEdit) {

        const updatedSite: Site = {
          id: this.siteId,
          ...siteData
        };

        await this.service.update(updatedSite);

      } else {

        await this.service.create(siteData);

      }

      this.router.navigate(['/sites']);

    } catch {
      this.error = 'Could not save. Try again.';
    } finally {
      this.saving = false;
    }

  }

}
