# VERSÉ Analytics Specification

## Funnel Definition
1. Product page view (`PRODUCT_VIEW`)
2. WhatsApp CTA click (`WHATSAPP_CLICK`)
3. Manual sale created in admin (`SALE_CREATED_MANUAL`)
4. Sale paid (`SALE_PAID`)
5. Sale delivered (`SALE_DELIVERED`)

## Primary KPIs
- WhatsApp Clicks
- Sales Count
- Conversion Rate = sales / clicks
- Average Ticket
- Net Profit
- Product-level Conversion
- Coupon Performance
- COD Pending Pipeline

## Event Payload
- type: Event type enum
- productId: Optional product id
- variantId: Optional variant id
- leadCode: Lead tracker id
- path: Client path
- meta: Free JSON data

## Lead Attribution
- Lead code generated at CTA click
- Lead code sent in WhatsApp message
- Admin can associate manual sale using lead code
- Sale-to-click conversion can be measured accurately

## Recommended Future Enhancements
- Add UTM dimensions in `meta`
- Add channel segmentation (Instagram stories, reels, profile link)
- Add repeat-customer cohorts
- Add lag-time KPI from click to payment
