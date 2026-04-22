export interface ProductType {
    id?: string,
    name: string,
    shortDescription: string,
    description: string,
    price: number,
    discount: number,
    images: string[],
    categoryId: string
}