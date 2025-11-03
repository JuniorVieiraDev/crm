export interface CustomerProps{
    name: string;
    email: string;
    phone: string;
    address: string | null;
    userId: string | null;
    id: string;
    created_at: Date | null;
    updated_at: Date | null;
}