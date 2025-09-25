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
exports.InvoicesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const invoice_entity_1 = require("./invoice.entity");
const invoice_item_entity_1 = require("./invoice-item.entity");
const tenant_entity_1 = require("../tenants/tenant.entity");
const subscription_entity_1 = require("../subscriptions/subscription.entity");
let InvoicesService = class InvoicesService {
    invoiceRepo;
    invoiceItemRepo;
    tenantRepo;
    subscriptionRepo;
    constructor(invoiceRepo, invoiceItemRepo, tenantRepo, subscriptionRepo) {
        this.invoiceRepo = invoiceRepo;
        this.invoiceItemRepo = invoiceItemRepo;
        this.tenantRepo = tenantRepo;
        this.subscriptionRepo = subscriptionRepo;
    }
    async createInvoice(tenantId, subscriptionId, items) {
        const tenant = await this.tenantRepo.findOne({ where: { id: tenantId } });
        const subscription = await this.subscriptionRepo.findOne({ where: { id: subscriptionId }, relations: ['plan'] });
        if (!tenant || !subscription) {
            throw new Error('Tenant or Subscription not found');
        }
        const totalAmount = items.reduce((sum, i) => sum + i.amount * (i.quantity ?? 1), 0);
        const invoiceNumber = `INV-${Date.now()}`;
        const invoice = this.invoiceRepo.create({
            tenant,
            subscription,
            invoiceNumber,
            amount: totalAmount,
            currency: subscription.plan.currency,
            status: 'pending',
            items: items.map(i => this.invoiceItemRepo.create({
                description: i.description,
                amount: i.amount,
                currency: subscription.plan.currency,
                quantity: i.quantity ?? 1,
            })),
        });
        return this.invoiceRepo.save(invoice);
    }
    async markAsPaid(invoiceId) {
        await this.invoiceRepo.update(invoiceId, { status: 'paid' });
        return this.invoiceRepo.findOne({ where: { id: invoiceId } });
    }
    async markAsFailed(invoiceId) {
        await this.invoiceRepo.update(invoiceId, { status: 'failed' });
        return this.invoiceRepo.findOne({ where: { id: invoiceId } });
    }
    async getInvoicesForTenant(tenantId) {
        return this.invoiceRepo.find({ where: { tenant: { id: tenantId } }, relations: ['items'] });
    }
};
exports.InvoicesService = InvoicesService;
exports.InvoicesService = InvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(invoice_entity_1.Invoice)),
    __param(1, (0, typeorm_1.InjectRepository)(invoice_item_entity_1.InvoiceItem)),
    __param(2, (0, typeorm_1.InjectRepository)(tenant_entity_1.Tenant)),
    __param(3, (0, typeorm_1.InjectRepository)(subscription_entity_1.Subscription)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], InvoicesService);
//# sourceMappingURL=invoices.service.js.map