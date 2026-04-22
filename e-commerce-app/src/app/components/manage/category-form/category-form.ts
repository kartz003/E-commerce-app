import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Category } from '../../../services/category';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-category-form',
  imports: [FormsModule, MatInputModule, MatButtonModule],
  templateUrl: './category-form.html',
  styleUrl: './category-form.scss',
})
export class CategoryForm {
  name!: string;
  categoryService = inject(Category);
  router = inject(Router);
  route = inject(ActivatedRoute);
  cdr = inject(ChangeDetectorRef);
  isEdit = false;
  id!: string;

  ngOnInit() {
    this.id = this.route.snapshot.params["id"];
    if(this.id) {
      this.isEdit = true;
      this.categoryService.getCategoryById(this.id).subscribe((result:any) => {
        this.name = result.name;
        this.cdr.detectChanges();
      });
    }
  }

  addCategory() {
    this.categoryService.addCategory(this.name).subscribe((result:any) => {
      alert("Category added");
      this.router.navigateByUrl("/admin/categories");
    });
  }

  updateCategory() {
    this.categoryService.updateCategory(this.id, this.name).subscribe((result:any) => {
      alert("Category updated");
      this.router.navigateByUrl("/admin/categories");
    });
  }
}
