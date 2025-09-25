import { TenantsService } from './tenants.service';
import { Tenant } from './tenant.entity';
export declare class TenantsController {
    private readonly tenantsService;
    constructor(tenantsService: TenantsService);
    findAll(): Promise<Tenant[]>;
    findOne(id: string): Promise<Tenant>;
    create(data: Partial<Tenant>): Promise<Tenant>;
    update(id: string, data: Partial<Tenant>): Promise<Tenant>;
    remove(id: string): Promise<void>;
}
