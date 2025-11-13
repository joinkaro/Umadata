
export type Page = 'home' | 'about';

export interface NavLink {
    name: string;
    page: Page;
}