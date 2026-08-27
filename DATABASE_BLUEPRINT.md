# VERSÉ Database Blueprint

## Core Entities
- Product
- Variant
- Tag
- ProductTag
- Coupon
- Promotion
- Lead
- Sale
- SaleItem
- Invoice
- Event

## Business Rules
- Currency is COP only
- Sales are manually created after WhatsApp close
- Coupon applies at manual invoice/sale step
- Inventory is deducted when sale is created
- Lead code can map click to sale

## Key Financial Fields
- Variant costCop
- Variant priceCop
- Sale subtotalCop
- Sale discountCop
- Sale shippingCop
- Sale totalCop
- Sale totalCostCop
- Sale grossProfitCop
- Sale netProfitCop

## Dropshipping Operation Fit
- No customer web checkout
- Manual sale registration reflects supplier operation model
- COD methods supported by payment type enum
- Pending states can be tracked via sale status
