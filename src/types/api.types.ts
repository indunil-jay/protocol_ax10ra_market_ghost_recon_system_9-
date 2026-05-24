// ─── Standard API response envelope ──────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  success: true;
  timestamp: number;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  code?: string;
  timestamp: number;
}

// ─── Paginated list ───────────────────────────────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ─── Helper to build a success response ──────────────────────────────────────
export function createApiResponse<T>(data: T): ApiResponse<T> {
  return { data, success: true, timestamp: Date.now() };
}

export function createApiError(
  error: string,
  code?: string
): ApiErrorResponse {
  return { success: false, error, code, timestamp: Date.now() };
}
