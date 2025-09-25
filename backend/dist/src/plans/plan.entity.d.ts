export declare class Plan {
    id: string;
    name: string;
    priceId: string | null;
    amount: number;
    currency: string;
    interval: string;
    features: string[];
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}
