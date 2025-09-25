import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './create-customer.dto';
import { UpdateCustomerDto } from './update-customer.dto';
export declare class CustomersController {
    private readonly customersService;
    constructor(customersService: CustomersService);
    create(dto: CreateCustomerDto): Promise<import("./customer.entity").Customer>;
    findAll(): Promise<import("./customer.entity").Customer[]>;
    findOne(id: string): Promise<import("./customer.entity").Customer>;
    update(id: string, dto: UpdateCustomerDto): Promise<import("./customer.entity").Customer>;
    remove(id: string): Promise<void>;
}
