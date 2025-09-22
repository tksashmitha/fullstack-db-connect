export interface ApiError {
  message: string;
  errors?: Array<{
    code: string;
    message: string;
    path: (string | number)[];
  }>;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface Stats {
  totalUsers: number;
  activeOrders: number;
  dbSize: string;
  apiRequests: number;
}
