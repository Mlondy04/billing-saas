"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const customer_entity_1 = require("./customer.entity");
const tenant_entity_1 = require("../tenants/tenant.entity");
let CustomersService = class CustomersService {
    customersRepo;
    tenantsRepo;
    constructor(customersRepo, tenantsRepo) {
        this.customersRepo = customersRepo;
        this.tenantsRepo = tenantsRepo;
    }
    async create(dto) {
        const tenant = await this.tenantsRepo.findOne({ where: { id: dto.tenantId } });
        if (!tenant)
            throw new common_1.NotFoundException('Tenant not found');
        const customer = this.customersRepo.create({
            name: dto.name,
            email: dto.email,
            tenant,
        });
        return this.customersRepo.save(customer);
    }
    findAll() {
        return this.customersRepo.find({
            relations: ['tenant', 'subscriptions'],
        });
    }
    async findOne(id) {
        const customer = await this.customersRepo.findOne({
            where: { id },
            relations: ['tenant', 'subscriptions'],
        });
        if (!customer)
            throw new common_1.NotFoundException('Customer not found');
        return customer;
    }
    async update(id, dto) {
        const customer = await this.findOne(id);
        Object.assign(customer, dto);
        return this.customersRepo.save(customer);
    }
    async remove(id) {
        const customer = await this.findOne(id);
        await this.customersRepo.remove(customer);
    }
};
exports.CustomersService = CustomersService;
exports.CustomersService = CustomersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __param(1, (0, typeorm_1.InjectRepository)(tenant_entity_1.Tenant)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], CustomersService);
//# sourceMappingURL=customers.service.js.map