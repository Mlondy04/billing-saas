import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { Tenant } from '../tenants/tenant.entity';
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    private configService;
    private tenantRepo;
    constructor(configService: ConfigService, tenantRepo: Repository<Tenant>);
    validate(payload: any): Promise<{
        id: string;
        email: string;
        name: string;
        tenantMetadata: {
            subscriptions: number;
            customers: number;
        };
    } | null>;
}
export {};
