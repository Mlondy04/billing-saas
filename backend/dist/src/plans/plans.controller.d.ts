import { PlansService } from './plans.service';
import { Plan } from './plan.entity';
export declare class PlansController {
    private readonly plansService;
    constructor(plansService: PlansService);
    findAll(): Promise<Plan[]>;
    findOne(id: string): Promise<Plan>;
    create(planData: Partial<Plan>): Promise<Plan>;
    update(id: string, updateData: Partial<Plan>): Promise<Plan>;
    remove(id: string): Promise<void>;
}
