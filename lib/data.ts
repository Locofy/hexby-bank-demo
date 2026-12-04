export type Point = { label: string; value: number }
export type Account = { id: string; name: string; number: string; type: string; balance: number; change: number; color: string }
export type Transaction = { id: number; name: string; category: string; amount: number; date: string; account: string; status: 'Pending' | 'Completed' }
export type Category = { name: string; value: number; color: string; pct?: string }
export type Budget = { name: string; spent: number; limit: number }
export type Goal = { name: string; saved: number; target: number; due: string; icon: string }
export type Contact = { name: string; handle: string; color: string }
export type BankCardData = {
  id: number; name: string; last4: string; exp: string; type: string; limit: number; used: number; theme: 'dark' | 'indigo' | 'sky'; frozen: boolean
  online?: boolean; intl?: boolean; nfc?: boolean
}
export type Bill = { name: string; due: string; amount: number; auto: boolean }
export type Holding = { ticker: string; name: string; value: number; change: number }
export type Loan = { id: string; name: string; icon: string; balance: number; original: number; apr: number; payment: number; due: string; status: 'On track' | 'Due soon' }
export type Offer = { name: string; category: string; value: string; desc: string; ends: string }
export type DocumentKind = 'Statements' | 'Tax' | 'Notices' | 'Agreements'
export type BankDocument = { name: string; kind: DocumentKind; account: string; date: string; size: string; isNew?: boolean }
export type Notification = { id: number; group: string; type: 'payments' | 'security' | 'insights'; icon: string; title: string; body: string; time: string; read: boolean }

// Deterministic pseudo-random so the demo data is stable across reloads
let seed = 42
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

export const user = { name: 'Maya Chen', initials: 'MC', plan: 'LSG Premier' }

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const monthLabels = months

// 30-day net worth trend
export const balanceTrend: Point[] = Array.from({ length: 30 }, (_, i) => ({
  label: i + 4 > 30 ? `Dec ${i - 26}` : `Nov ${i + 4}`,
  value: Math.round(118000 + i * 620 + Math.sin(i / 3) * 2400 + rnd() * 1800),
}))

export const incomeVsSpend = months.map((m, i) => ({
  label: m,
  income: Math.round(9800 + i * 90 + rnd() * 900),
  spend: Math.round(6200 + Math.sin(i / 2) * 900 + rnd() * 700),
}))

export const savingsGrowth: Point[] = months.map((m, i) => ({
  label: m,
  value: Math.round(42000 * Math.pow(1.018, i) + rnd() * 600),
}))

export const portfolio: Point[] = months.map((m, i) => ({
  label: m,
  value: Math.round(64000 + i * 1450 + Math.sin(i) * 3200 + rnd() * 2000),
}))

export const accounts: Account[] = [
  { id: 'chk', name: 'Everyday Checking', number: '•••• 4821', type: 'Checking', balance: 18432.57, change: 2.4, color: '#e5484d' },
  { id: 'sav', name: 'High-Yield Savings', number: '•••• 9930', type: 'Savings · 4.35% APY', balance: 52840.12, change: 1.8, color: '#f0857a' },
  { id: 'inv', name: 'LSG Invest', number: '•••• 1174', type: 'Brokerage', balance: 81206.44, change: 5.6, color: '#c4282e' },
  { id: 'cc', name: 'LSG Platinum Card', number: '•••• 7702', type: 'Credit', balance: -2318.9, change: -0.9, color: '#a8a29e' },
]

const merchants: [string, string, number][] = [
  ['Whole Foods Market', 'Groceries', -86.42],
  ['Payroll · Lumen Labs', 'Income', 4850.0],
  ['Blue Bottle Coffee', 'Dining', -6.75],
  ['Uber', 'Transport', -23.1],
  ['Netflix', 'Subscriptions', -15.49],
  ['Con Edison', 'Utilities', -112.3],
  ['Apple Store', 'Shopping', -249.0],
  ['Transfer from Alex Rivera', 'Transfer', 120.0],
  ['Sweetgreen', 'Dining', -17.85],
  ['Delta Air Lines', 'Travel', -412.6],
  ['Equinox', 'Health', -205.0],
  ['Trader Joe’s', 'Groceries', -54.19],
  ['Spotify', 'Subscriptions', -11.99],
  ['Interest payment', 'Income', 186.4],
  ['Shell', 'Transport', -48.22],
  ['Rent · Greystar', 'Housing', -2650.0],
  ['Amazon', 'Shopping', -73.48],
  ['Dividend · VTI', 'Income', 94.12],
]

export const transactions: Transaction[] = Array.from({ length: 36 }, (_, i) => {
  const [name, category, amount] = merchants[i % merchants.length]
  const day = 30 - Math.floor(i * 0.8)
  return {
    id: i + 1,
    name,
    category,
    amount: Math.round(amount * (0.85 + rnd() * 0.3) * 100) / 100,
    date: `Nov ${day}, 2026`,
    account: amount > 0 ? 'Everyday Checking' : i % 3 === 0 ? 'LSG Platinum Card' : 'Everyday Checking',
    status: i === 0 || i === 3 ? 'Pending' : 'Completed',
  }
})

export const categories: Category[] = [
  { name: 'Housing', value: 2650, color: '#c4282e' },
  { name: 'Groceries', value: 612, color: '#e5484d' },
  { name: 'Dining', value: 438, color: '#f0857a' },
  { name: 'Travel', value: 412, color: '#f8b4a6' },
  { name: 'Shopping', value: 386, color: '#fbd5cb' },
  { name: 'Transport', value: 214, color: '#d6d3d1' },
  { name: 'Other', value: 341, color: '#ece9e7' },
]

export const budgets: Budget[] = [
  { name: 'Groceries', spent: 612, limit: 800 },
  { name: 'Dining', spent: 438, limit: 400 },
  { name: 'Shopping', spent: 386, limit: 600 },
  { name: 'Transport', spent: 214, limit: 300 },
  { name: 'Entertainment', spent: 92, limit: 200 },
]

export type BudgetPeriod = { month: string; day: number; days: number }
/* Where the demo's budget month stands (its data runs through November). */
export const budgetPeriod: BudgetPeriod = { month: 'Nov', day: 22, days: 30 }

export const goals: Goal[] = [
  { name: 'Japan trip', saved: 4200, target: 6000, due: 'Apr 2027', icon: 'plane' },
  { name: 'Emergency fund', saved: 21500, target: 25000, due: 'Feb 2027', icon: 'shield' },
  { name: 'New car', saved: 8300, target: 30000, due: 'Dec 2027', icon: 'car' },
]

export const contacts: Contact[] = [
  { name: 'Diego Morales', handle: '@diego', color: '#0f766e' },
  { name: 'Hannah Wu', handle: '@hwu', color: '#b45309' },
  { name: 'Alex Rivera', handle: '@alexr', color: '#1d4ed8' },
  { name: 'Priya Shah', handle: '@priya', color: '#7c3aed' },
  { name: 'Jordan Lee', handle: '@jlee', color: '#15803d' },
  { name: 'Sam Okafor', handle: '@samo', color: '#be123c' },
  { name: 'Lena Park', handle: '@lenap', color: '#a16207' },
]

export const cards: BankCardData[] = [
  { id: 1, name: 'LSG Platinum', last4: '7702', exp: '08/29', type: 'Credit', limit: 15000, used: 2318.9, theme: 'dark', frozen: false },
  { id: 2, name: 'Everyday Debit', last4: '4821', exp: '03/28', type: 'Debit', limit: 5000, used: 1240.3, theme: 'indigo', frozen: false },
  { id: 3, name: 'Virtual · Online', last4: '3391', exp: '11/27', type: 'Virtual', limit: 1000, used: 186.2, theme: 'sky', frozen: true },
]

export const bills: Bill[] = [
  { name: 'Rent · Greystar', due: 'Dec 1', amount: 2650, auto: true },
  { name: 'Con Edison', due: 'Dec 6', amount: 108.4, auto: true },
  { name: 'Verizon Wireless', due: 'Dec 11', amount: 85, auto: false },
  { name: 'LSG Platinum', due: 'Dec 18', amount: 2318.9, auto: false },
]

export const holdings: Holding[] = [
  { ticker: 'VTI', name: 'Vanguard Total Market', value: 32480.2, change: 1.2 },
  { ticker: 'AAPL', name: 'Apple Inc.', value: 14210.5, change: -0.6 },
  { ticker: 'MSFT', name: 'Microsoft Corp.', value: 12988.0, change: 0.9 },
  { ticker: 'BND', name: 'Vanguard Total Bond', value: 11402.74, change: 0.1 },
  { ticker: 'VXUS', name: 'Vanguard Intl. Stock', value: 10125.0, change: 0.7 },
]

export const fmt = (n: number, opts: Intl.NumberFormatOptions = {}): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', ...opts }).format(n).replace('-', '−')

export const loans: Loan[] = [
  { id: 'auto', name: 'Auto loan', icon: 'car', balance: 14280.55, original: 32000, apr: 5.49, payment: 612.4, due: 'Dec 12', status: 'On track' },
  { id: 'home', name: 'Mortgage', icon: 'home', balance: 386420.1, original: 450000, apr: 6.125, payment: 2734.18, due: 'Dec 1', status: 'On track' },
  { id: 'student', name: 'Student loan', icon: 'bank', balance: 8940.0, original: 28000, apr: 4.2, payment: 310.0, due: 'Dec 20', status: 'Due soon' },
]
export const loanPayoff: Point[] = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((label, i) => ({ label, value: Math.round(428000 - i * 1740 - i * i * 18) }))

export const offers: Offer[] = [
  { name: 'Blue Bottle Coffee', category: 'Dining', value: '10% back', desc: 'On purchases of $5 or more, up to $15 total.', ends: 'Dec 31' },
  { name: 'Delta Air Lines', category: 'Travel', value: '5,000 pts', desc: 'When you spend $500 or more on flights.', ends: 'Jan 15' },
  { name: 'Whole Foods Market', category: 'Groceries', value: '$20 back', desc: 'Spend $150 or more in one visit.', ends: 'Dec 20' },
  { name: 'Uber', category: 'Transport', value: '3x points', desc: 'On rides and Uber Eats orders this month.', ends: 'Dec 31' },
  { name: 'Apple Store', category: 'Shopping', value: '$50 back', desc: 'On a single purchase of $500 or more.', ends: 'Jan 4' },
  { name: 'Equinox', category: 'Health', value: '15% back', desc: 'On monthly membership dues, up to $45.', ends: 'Feb 1' },
]

export const documents: BankDocument[] = [
  { name: 'November 2026 statement', kind: 'Statements', account: 'Everyday Checking', date: 'Dec 1, 2026', size: '184 KB', isNew: true },
  { name: 'November 2026 card statement', kind: 'Statements', account: 'LSG Platinum Card', date: 'Dec 1, 2026', size: '212 KB', isNew: true },
  { name: 'October 2026 statement', kind: 'Statements', account: 'Everyday Checking', date: 'Nov 1, 2026', size: '179 KB' },
  { name: 'Q3 2026 brokerage statement', kind: 'Statements', account: 'LSG Invest', date: 'Oct 5, 2026', size: '402 KB' },
  { name: 'Form 1099-INT (2025)', kind: 'Tax', account: 'High-Yield Savings', date: 'Jan 31, 2026', size: '96 KB' },
  { name: 'Form 1099-DIV (2025)', kind: 'Tax', account: 'LSG Invest', date: 'Feb 14, 2026', size: '118 KB' },
  { name: 'Savings rate change notice', kind: 'Notices', account: 'High-Yield Savings', date: 'Sep 12, 2026', size: '64 KB' },
  { name: 'Cardholder agreement', kind: 'Agreements', account: 'LSG Platinum Card', date: 'Aug 8, 2024', size: '1.2 MB' },
  { name: 'Deposit account agreement', kind: 'Agreements', account: 'Everyday Checking', date: 'Mar 14, 2021', size: '860 KB' },
]

export const notifications: Notification[] = [
  { id: 1, group: 'Today', type: 'payments', icon: 'arrowDown', title: 'Deposit received', body: 'Payroll · Lumen Labs deposited $4,629.70 into Everyday Checking.', time: '9:02 AM', read: false },
  { id: 2, group: 'Today', type: 'security', icon: 'shield', title: 'New sign-in on MacBook Pro', body: 'Chrome on macOS · New York, NY. Not you? Secure your account.', time: '8:41 AM', read: false },
  { id: 3, group: 'Today', type: 'payments', icon: 'receipt', title: 'Bill due in 3 days', body: 'Verizon Wireless · $85.00 is due Dec 11.', time: '7:00 AM', read: false },
  { id: 4, group: 'Yesterday', type: 'payments', icon: 'card', title: 'Large purchase', body: 'Delta Air Lines charged $412.60 to LSG Platinum.', time: '6:18 PM', read: true },
  { id: 5, group: 'Yesterday', type: 'insights', icon: 'chart', title: 'Dining is over budget', body: 'You’ve spent $438 of $400 this month.', time: '12:30 PM', read: true },
  { id: 6, group: 'Earlier', type: 'security', icon: 'lock', title: 'Password changed', body: 'Your password was updated successfully.', time: 'Nov 26', read: true },
  { id: 7, group: 'Earlier', type: 'payments', icon: 'swap', title: 'Transfer complete', body: '$1,000.00 moved from Savings to Checking.', time: 'Nov 24', read: true },
]

export const faqs: [string, string][] = [
  ['How do I report a lost or stolen card?', 'Go to Cards, choose the card and turn on Freeze card right away. Then use Report lost to order a replacement, which arrives in 3–5 business days.'],
  ['How do I dispute a charge?', 'Open the transaction in Transactions and choose Dispute. We’ll give you a temporary credit while we look into it, usually within 10 business days.'],
  ['When do transfers arrive?', 'Transfers between LSG accounts and to other LSG customers are instant. Transfers to other banks arrive in 1–2 business days.'],
  ['What are the wire transfer limits?', 'Domestic wires are limited to $50,000 a day and international wires to $25,000 a day. Contact us to raise your limit.'],
  ['How do I update my address?', 'Go to Settings › Personal details. Changes are reviewed within one business day.'],
]

export const tickets = [
  { id: 'SR-20418', title: 'Raise daily card limit', date: 'Dec 2, 2026', status: 'In progress' },
  { id: 'SR-19877', title: 'Dispute: Amazon order', date: 'Nov 18, 2026', status: 'Resolved' },
  { id: 'SR-19102', title: 'Replace damaged debit card', date: 'Oct 30, 2026', status: 'Resolved' },
]
