export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export interface Subcategory {
  name: string;
  price: number;
  duration: string;
  rating: string;
  img: string;
}

export interface Service {
  serviceKey: string;
  serviceName: string;
  subcategories: Subcategory[];
}
