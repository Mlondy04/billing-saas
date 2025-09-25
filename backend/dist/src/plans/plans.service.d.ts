import { Repository } from 'typeorm';
import { Plan } from './plan.entity';
export declare class PlansService {
    private readonly planRepo;
    constructor(planRepo: Repository<Plan>);
    findAll(): Promise<Plan[]>;
    findOne(id: string): Promise<Plan>;
    create(planData: Partial<Plan>): Promise<Plan>;
    update(id: string, updateData: Partial<Plan>): Promise<Plan>;
    remove(id: string): Promise<void>;
}
