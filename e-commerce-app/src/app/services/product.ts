import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductType } from '../types/product';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Product {
  http = inject(HttpClient);
  constructor() { }

  getProducts() {
    return this.http.get<ProductType[]>(environment.apiUrl + "/product");
  }

  getProductById(id: string) {
    return this.http.get<ProductType>(environment.apiUrl + "/product/" + id);
  }

  addProduct(model: ProductType) {
    return this.http.post(environment.apiUrl + "/product", model);
  }

  updateProduct(id: string, model: ProductType) {
    return this.http.put(environment.apiUrl + "/product/" + id, model);
  }

  deleteProductById(id: string) {
    return this.http.delete(environment.apiUrl + "/product/" + id);
  }
}
