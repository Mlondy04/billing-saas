import { Repository } from 'typeorm';
import { Tenant } from './tenant.entity';
export declare class TenantsService {
    private readonly tenantRepo;
    constructor(tenantRepo: Repository<Tenant>);
    findAll(): Promise<Tenant[]>;
    findOne(id: string): Promise<Tenant>;
    create(data: Partial<Tenant>): Promise<Tenant>;
    update(id: string, data: Partial<Tenant>): Promise<Tenant>;
    remove(id: string): Promise<void>;
}
