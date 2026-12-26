export interface HomeCategory {
    id:number;
    title:string;
    image:string;
    alt:string;
    path:string;
}

export interface TrendingProduct {
    id: number;
    name: string;
    image: string;
    price: number;
    salePrice?: number;
    path: string;
}

export interface SaleProduct {
    id: number;
    name: string;
    image: string;
    price: number;
    salePrice: number;
    path: string;
}