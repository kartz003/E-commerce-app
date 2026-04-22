import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Brand } from "../../../services/brand";
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-brand-form',
  imports: [FormsModule, MatInputModule, MatButtonModule],
  templateUrl: './brand-form.html',
  styleUrl: './brand-form.scss',
})
export class BrandForm {
  name!: string;
  brandService = inject(Brand);
  router = inject(Router);
  route = inject(ActivatedRoute);
  cdr = inject(ChangeDetectorRef);
  isEdit = false;
  id!: string;

  ngOnInit() {
    this.id = this.route.snapshot.params["id"];
    if(this.id) {
      this.isEdit = true;
      this.brandService.getBrandById(this.id).subscribe((result:any) => {
        this.name = result.name;
        this.cdr.detectChanges();
      });
    }
  }

  addBrand() {
    this.brandService.addBrand(this.name).subscribe((result:any) => {
      alert("Brand added");
      this.router.navigateByUrl("/admin/brands");
    });
  }

  updateBrand() {
    this.brandService.updateBrand(this.id, this.name).subscribe((result:any) => {
      alert("Brand updated");
      this.router.navigateByUrl("/admin/brands");
    });
  }
}
