// Types
import type { Nullable } from './common';

export interface Contact {
  first_name: string;
  last_name: string;
  email: string;
  gender: string;
  phone: string;
  note: string;
  telegram: string;
  avatar: string;
  company: string;
  address: Nullable<string>;
  createdAt: number;
  updatedAt: number;
  id: number;
}

export interface MetaData {
  skipped: number;
  limit: number;
  total: number;
  criteria: Record<string, any>;
}
export interface GetAllContactsResponse {
  meta: MetaData;
  items: Contact[];
}

export interface GetAllContactsQuery {
  skip?: number;
  limit?: number;
  where?: Record<string, any>;
  sort?: string;
}
