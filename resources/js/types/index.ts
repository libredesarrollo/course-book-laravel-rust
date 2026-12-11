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

export type PostType = 'advert' | 'post' | 'course' | 'movie';

export interface Post {
    id: number;
    category_id: number;
    title: string;
    slug: string;
    description: string;
    type: PostType;
    date: string | null;
    image: string | null;
    text: string | null;
    posted: boolean;
    created_at: string;
    updated_at: string;
    category?: Category;
}

export type CartEntry = [Post, number];
export type Cart = Record<string, CartEntry>;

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

export interface BlogFilters {
    type?: PostType | null;
    category_id?: number | null;
    search?: string | null;
    from?: string | null;
    to?: string | null;
    sort_column?: string | null;
    sort_direction?: SortDirection | null;
}

export type ContactType = 'company' | 'person';
export type ContactChoice = 'advert' | 'post' | 'course' | 'movie' | 'other';

export interface ContactCompany {
    id: number;
    name: string;
    identification: string;
    email: string;
    extra: string;
    choices: ContactChoice;
    contact_general_id: number;
    created_at: string;
    updated_at: string;
}

export interface ContactPerson {
    id: number;
    name: string;
    surname: string;
    choices: ContactChoice;
    other: string;
    contact_general_id: number;
    created_at: string;
    updated_at: string;
}

export interface ContactDetail {
    id: number;
    extra: string;
    contact_general_id: number;
    created_at: string;
    updated_at: string;
}

export interface ContactGeneral {
    id: number;
    subject: string;
    message: string;
    type: ContactType;
    created_at: string;
    updated_at: string;
    company?: ContactCompany | null;
    person?: ContactPerson | null;
    detail?: ContactDetail | null;
}

export interface Todo {
    id: number;
    user_id: number;
    name: string;
    status: boolean | number;
    count: number;
    created_at: string;
    updated_at: string;
}
