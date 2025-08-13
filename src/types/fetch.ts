export type RequestOptions<TBody = unknown> = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: TBody;
  cancelToken?: string;
};

export type FetchClientConfig = {
  baseUrl?: string;
  headers?: Record<string, string>;
  timeout?: number;
};

export type Interceptor<T> = (input: T) => T | Promise<T>;
