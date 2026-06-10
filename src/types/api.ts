export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FilterOptions {
  category?: string;
  level?: string;
  price?: 'free' | 'paid' | 'all';
  rating?: number;
  language?: string;
  sortBy?: 'popular' | 'newest' | 'rating' | 'price-low' | 'price-high';
  search?: string;
}
