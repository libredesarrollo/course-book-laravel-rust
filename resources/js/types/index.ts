export type UserRole = 'regular' | 'admin';

export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
}

export interface Category {
    id: number;
    title: string;
    slug: string;
    created_at: string;
    updated_at: string;
}

export interface Post {
    id: number;
    category_id: number;
    title: string;
    slug: string;
    description: string;
    posted: boolean;
    created_at: string;
    updated_at: string;
    category?: Category;
}

export type SortDirection = 'asc' | 'desc';

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface Paginator<T> {
    data: T[];
    links: PaginationLink[];
    current_page: number;
    first_page_url: string | null;
    from: number | null;
    last_page: number;
    last_page_url: string | null;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
}

export interface CategoryFilters {
    search?: string | null;
    sort_column?: string | null;
    sort_direction?: SortDirection | null;
}
