import { Subscription } from '../subscriptions/subscription.entity';
import { Customer } from '../customers/customer.entity';
export declare class Tenant {
    id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    companyName: string;
    industry: string;
    companySize: string;
    website: string;
    businessAddress: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    taxId: string;
    vatNumber: string;
    subscriptions: Subscription[];
    customers: Customer[];
    createdAt: Date;
    updatedAt: Date;
}
