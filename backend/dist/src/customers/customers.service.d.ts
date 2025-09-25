import { Repository } from 'typeorm';
import { Customer } from './customer.entity';
import { CreateCustomerDto } from './create-customer.dto';
import { UpdateCustomerDto } from './update-customer.dto';
import { Tenant } from '../tenants/tenant.entity';
export declare class CustomersService {
    private customersRepo;
    private tenantsRepo;
    constructor(customersRepo: Repository<Customer>, tenantsRepo: Repository<Tenant>);
    create(dto: CreateCustomerDto): Promise<Customer>;
    findAll(): Promise<Customer[]>;
    findOne(id: string): Promise<Customer>;
    update(id: string, dto: UpdateCustomerDto): Promise<Customer>;
    remove(id: string): Promise<void>;
}
