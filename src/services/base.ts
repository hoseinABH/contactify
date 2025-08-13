import type { FetchClientConfig, Interceptor, RequestOptions } from '@/types/fetch';

export default class FetchClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;
  private timeout: number;

  private requestInterceptor?: Interceptor<RequestInit>;
  private responseInterceptor?: Interceptor<Response>;
  private activeControllers: Record<string, AbortController> = {};

  constructor({ baseUrl = '', headers = {}, timeout = 10000 }: FetchClientConfig = {}) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = headers;
    this.timeout = timeout;
  }

  setRequestInterceptor(fn: Interceptor<RequestInit>) {
    this.requestInterceptor = fn;
  }

  setResponseInterceptor(fn: Interceptor<Response>) {
    this.responseInterceptor = fn;
  }

  async request<TResponse = unknown, TBody = unknown>(
    endpoint: string,
    { method = 'GET', headers = {}, body, cancelToken }: RequestOptions<TBody> = {},
  ): Promise<TResponse> {
    if (cancelToken && this.activeControllers[cancelToken]) {
      console.log('Aborting Previous Requests');
      this.activeControllers[cancelToken].abort();
    }
    const controller = new AbortController();
    if (cancelToken) {
      this.activeControllers[cancelToken] = controller;
    }
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    const url = this.baseUrl + endpoint;

    let options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...this.defaultHeaders,
        ...headers,
      },
      signal: controller.signal,
    };

    if (body && method !== 'GET') {
      options.body = JSON.stringify(body);
    }

    if (this.requestInterceptor) {
      options = await this.requestInterceptor(options);
    }

    try {
      const response = await fetch(url, options);
      clearTimeout(timeoutId);

      if (this.responseInterceptor) {
        await this.responseInterceptor(response);
      }

      const contentType = response.headers.get('content-type');
      let data: unknown;

      if (contentType?.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        throw new Error(
          typeof data === 'object' && data !== null && 'message' in data
            ? (data as any).message
            : `Request failed with status ${response.status}`,
        );
      }
      return data as TResponse;
    } catch (err: any) {
      if (err.name === 'AbortError') {
        throw new Error('Request timed out');
      }
      throw err;
    }
  }

  get<TResponse>(url: string, options?: RequestOptions): Promise<TResponse> {
    return this.request<TResponse>(url, { ...options, method: 'GET' });
  }

  post<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options?: RequestOptions<TBody>,
  ): Promise<TResponse> {
    return this.request<TResponse, TBody>(url, { ...options, method: 'POST', body });
  }

  put<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options?: RequestOptions<TBody>,
  ): Promise<TResponse> {
    return this.request<TResponse, TBody>(url, { ...options, method: 'PUT', body });
  }

  delete<TResponse>(url: string, options?: RequestOptions): Promise<TResponse> {
    return this.request<TResponse>(url, { ...options, method: 'DELETE' });
  }
}
