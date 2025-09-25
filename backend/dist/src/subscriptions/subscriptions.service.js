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
var SubscriptionsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const subscription_entity_1 = require("./subscription.entity");
const plan_entity_1 = require("../plans/plan.entity");
const tenant_entity_1 = require("../tenants/tenant.entity");
const invoice_entity_1 = require("../invoices/invoice.entity");
const invoice_item_entity_1 = require("../invoices/invoice-item.entity");
const stripe_service_1 = require("../stripe/stripe.service");
let SubscriptionsService = SubscriptionsService_1 = class SubscriptionsService {
    subsRepo;
    planRepo;
    tenantRepo;
    stripeService;
    invoiceRepo;
    invoiceItemRepo;
    constructor(subsRepo, planRepo, tenantRepo, stripeService, invoiceRepo, invoiceItemRepo) {
        this.subsRepo = subsRepo;
        this.planRepo = planRepo;
        this.tenantRepo = tenantRepo;
        this.stripeService = stripeService;
        this.invoiceRepo = invoiceRepo;
        this.invoiceItemRepo = invoiceItemRepo;
    }
    logger = new common_1.Logger(SubscriptionsService_1.name);
    async createCheckout(planId, tenantId) {
        const plan = await this.planRepo.findOne({ where: { id: planId } });
        if (!plan)
            throw new Error('Plan not found');
        if (!plan.priceId) {
            throw new Error('Plan does not have an associated Stripe priceId');
        }
        const session = await this.stripeService.createCheckoutSession(plan.priceId, tenantId);
        return { url: session.url };
    }
    async getStatus(tenantId) {
        const sub = await this.subsRepo.findOne({
            where: { tenant: { id: tenantId } },
            relations: ['plan'],
        });
        return sub || { status: 'none' };
    }
    async handleWebhook(event) {
        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object;
                const tenantId = session.metadata?.tenantId;
                this.logger.log(`✅ Checkout completed for tenant: ${tenantId}`);
                break;
            }
            case 'customer.subscription.created': {
                const subscription = event.data.object;
                const tenantId = subscription.metadata?.tenantId;
                const priceId = subscription.items.data[0]?.price.id;
                if (!tenantId || !priceId) {
                    this.logger.error('❌ Missing tenantId or priceId in subscription metadata/items');
                    return;
                }
                const plan = await this.planRepo.findOne({ where: { priceId } });
                if (!plan) {
                    this.logger.error(`❌ Plan not found for priceId: ${priceId}`);
                    return;
                }
                await this.subsRepo.save({
                    tenant: { id: tenantId },
                    plan,
                    status: subscription.status,
                    stripeSubscriptionId: subscription.id,
                    currentPeriodEnd: subscription.current_period_end,
                });
                this.logger.log(`📦 Subscription created in DB: ${subscription.id}`);
                break;
            }
            case 'invoice.paid': {
                this.logger.debug('Handling invoice.paid ✅');
                const stripeInvoice = event.data.object;
                await this.handleInvoicePaid(stripeInvoice);
                break;
            }
            case 'invoice.payment_failed': {
                const stripeInvoice = event.data.object;
                if (!stripeInvoice.subscription)
                    return;
                await this.subsRepo.update({ stripeSubscriptionId: stripeInvoice.subscription }, { status: 'past_due' });
                this.logger.warn(`⚠️ Invoice failed: ${stripeInvoice.id}`);
                break;
            }
            case 'customer.subscription.updated': {
                const subscription = event.data.object;
                await this.subsRepo.update({ stripeSubscriptionId: subscription.id }, {
                    status: subscription.status,
                    currentPeriodEnd: subscription.current_period_end,
                });
                this.logger.log(`🔄 Subscription updated in DB: ${subscription.id}`);
                break;
            }
            case 'customer.subscription.deleted': {
                const subscription = event.data.object;
                await this.subsRepo.update({ stripeSubscriptionId: subscription.id }, { status: 'canceled' });
                this.logger.log(`❌ Subscription canceled in DB: ${subscription.id}`);
                break;
            }
            default: {
                this.logger.debug(`Unhandled Stripe event: ${event.type}`);
            }
        }
    }
    async handleInvoicePaid(stripeInvoice) {
        if (!stripeInvoice.subscription)
            return;
        await this.subsRepo.update({ stripeSubscriptionId: stripeInvoice.subscription }, { status: 'active' });
        const subscription = await this.subsRepo.findOne({
            where: { stripeSubscriptionId: stripeInvoice.subscription },
            relations: ['tenant', 'plan'],
        });
        if (!subscription)
            return;
        const invoiceItems = stripeInvoice.lines.data.map(line => this.invoiceItemRepo.create({
            description: line.description ?? '',
            amount: line.amount ?? 0,
            currency: line.currency ?? 'usd',
            quantity: line.quantity ?? 1,
        }));
        const invoice = this.invoiceRepo.create({
            subscription,
            tenant: subscription.tenant,
            invoiceNumber: stripeInvoice.id,
            amount: stripeInvoice.amount_paid,
            currency: stripeInvoice.currency,
            status: 'paid',
            items: invoiceItems,
        });
        await this.invoiceRepo.save(invoice);
        this.logger.log(`💰 Invoice saved in DB: ${stripeInvoice.id}`);
    }
};
exports.SubscriptionsService = SubscriptionsService;
exports.SubscriptionsService = SubscriptionsService = SubscriptionsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(subscription_entity_1.Subscription)),
    __param(1, (0, typeorm_1.InjectRepository)(plan_entity_1.Plan)),
    __param(2, (0, typeorm_1.InjectRepository)(tenant_entity_1.Tenant)),
    __param(4, (0, typeorm_1.InjectRepository)(invoice_entity_1.Invoice)),
    __param(5, (0, typeorm_1.InjectRepository)(invoice_item_entity_1.InvoiceItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        stripe_service_1.StripeService,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SubscriptionsService);
//# sourceMappingURL=subscriptions.service.js.map