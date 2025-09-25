import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { Tenant } from '../tenants/tenant.entity';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private tenantRepo;
    private jwtService;
    constructor(tenantRepo: Repository<Tenant>, jwtService: JwtService);
    registerTenant(registerDto: RegisterDto): Promise<{
        token: string;
    }>;
    login(email: string, password: string): Promise<{
        token: string;
    }>;
    getProfile(tenantId: string): Promise<Tenant>;
}
