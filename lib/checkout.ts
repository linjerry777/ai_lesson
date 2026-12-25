// Cart and checkout rules shared by the store pages.

/** Open since 2026-12-25 (Jerry). Set to false to close the store: no cart, no checkout. */
export const CART_ENABLED: boolean = true

/** Shown next to every buy button; the buyer ticks it before paying (Taiwan's 7-day rule exempts digital goods only with notice and prior consent). */
export const DIGITAL_CONSENT = '這是數位商品，付款後馬上給我，我同意不適用 7 天鑑賞期'
export const MAX_ITEMS = 20
