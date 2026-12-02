export interface User {
    id: number;
    name: string;
    email: string;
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
