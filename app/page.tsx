"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

type FadeInSectionProps = {
id?: string;
className?: string;
children: ReactNode;
};

function FadeInSection({ id, className = "", children }: FadeInSectionProps) {
const sectionRef = useRef<HTMLElement | null>(null);
const [visible, setVisible] = useState(false);

useEffect(() => {
const node = sectionRef.current;
if (!node) return;

const observer = new IntersectionObserver(
(entries) => {
for (const entry of entries) {
if (entry.isIntersecting) {
setVisible(true);
observer.unobserve(entry.target);
}
}
},
{ threshold: 0.16 }
);

observer.observe(node);
return () => observer.disconnect();
}, []);

return (
<section
id={id}
ref={sectionRef}
className={`transition-all duration-700 ease-out ${
visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
} ${className}`}
>
{children}
</section>
);
}

type EmailCaptureFormProps = {
id?: string;
source: "hero" | "final-cta" | "exit-intent";
buttonText: string;
microcopy: string;
onSuccess?: () => void;
};

function EmailCaptureForm({
id,
source,
buttonText,
microcopy,
onSuccess
}: EmailCaptureFormProps) {
const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
"idle"
);
const [feedback, setFeedback] = useState("");

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
event.preventDefault();
setStatus("loading");
setFeedback("");

const formData = new FormData(event.currentTarget);
const name = String(formData.get("name") ?? "").trim();
const email = String(formData.get("email") ?? "").trim();

try {
const response = await fetch("/api/subscribe", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ name, email, source })
});

const data = (await response.json()) as { success?: boolean; error?: string };

if (!response.ok || !data.success) {
setStatus("error");
setFeedback(data.error ?? "Something went wrong. Please try again.");
return;
}

setStatus("success");
setFeedback("You’re in. Check your inbox for your 7-email follow-up playbook.");
event.currentTarget.reset();
onSuccess?.();
} catch {
setStatus("error");
setFeedback("Network issue. Please try again in a moment.");
}
}

return (
<form
id={id}
onSubmit={handleSubmit}
className="w-full rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 sm:p-5"
aria-label="Email signup form"
>
<div className="grid gap-3 sm:grid-cols-2">
<div>
<label htmlFor={`${source}-name`} className="mb-1.5 block text-sm text-slate-300">
Name
</label>
<input
id={`${source}-name`}
name="name"
type="text"
autoComplete="name"
placeholder="Alex Morgan"
className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-100 outline-none ring-emerald-400 transition focus:ring-2"
aria-label="Name"
/>
</div>
<div>
<label htmlFor={`${source}-email`} className="mb-1.5 block text-sm text-slate-300">
Work email
</label>
<input
id={`${source}-email`}
name="email"
type="email"
required
autoComplete="email"
placeholder="alex@agency.com"
className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-100 outline-none ring-emerald-400 transition focus:ring-2"
aria-label="Work email"
/>
</div>
</div>

<button
type="submit"
disabled={status === "loading"}
className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
>
{status === "loading" ? "Submitting..." : `${buttonText} →`}
</button>

<p className="mt-2 text-center text-xs text-slate-400">{microcopy}</p>

<p className="mt-2 min-h-5 text-center text-sm" aria-live="polite">
{status === "success" && <span className="text-emerald-300">{feedback}</span>}
{status === "error" && <span className="text-rose-300">{feedback}</span>}
</p>
</form>
);
}

const logoPlaceholders = [
"Boutique Design Agency",
"Growth Marketing Studio",
"Web Development Shop",
"Fractional CFO Collective",
"Bookkeeping Partner"
];

const painPoints = [
{
icon: "😩",
title: "Manual chasing steals your Fridays",
description:
"Most agency owners spend 5 to 8 hours every week writing follow-up emails by hand. That’s up to 32 hours a month you could spend on client delivery or sales.",
impact: "Typical hidden cost: $2,000 to $3,500 monthly in lost billable time."
},
{
icon: "😬",
title: "Tone mistakes damage client relationships",
description:
"When reminders are rushed, they’re often too soft to get paid or too harsh for a valued client. Teams lose confidence and delay outreach, which pushes payments even further past due.",
impact: "Common delay penalty: 7 to 14 extra days waiting on cash."
},
{
icon: "💸",
title: "No visibility into what’s truly at risk",
description:
"Most teams can’t quickly see which invoices are likely to slip into 60+ days late. Without clear prioritization, high-risk invoices stay untouched while cash flow stress increases.",
impact: "Cash unpredictability can block hiring, payroll, and ad spend."
}
];

const transformations = [
{
before:
"Before: You write every reminder manually, second-guess every message, and still forget to follow up on time.",
after:
"After: DunningPilot drafts and schedules follow-ups in your voice, so reminders go out consistently and professionally."
},
{
before:
"Before: You worry each email might sound pushy or weak, so difficult invoices sit untouched for days.",
after:
"After: AI tone guardrails adapt by invoice age and client relationship, so messages stay polite, firm, and effective."
},
{
before:
"Before: You can’t tell what to chase first, so overdue invoices pile up and cash planning stays reactive.",
after:
"After: Risk scoring highlights high-impact invoices first, so your team works the exact accounts that move cash fastest."
}
];

const features = [
{
icon: "📈",
title: "Cash Impact Forecast",
description:
"See projected cash recovery from your current overdue stack in seconds. Prioritize work where the payout is highest this week.",
benefit: "Know where to focus to unlock cash quickly."
},
{
icon: "✍️",
title: "AI Follow-up Sequences",
description:
"Generate full reminder sequences tailored by due date, amount, and client behavior. Every message is editable before send.",
benefit: "Get paid faster without sounding robotic."
},
{
icon: "🧠",
title: "Reply Intent Triage",
description:
"Incoming responses are categorized as promise-to-pay, dispute, or stall. Your team gets a recommended next action instantly.",
benefit: "Cut inbox chaos and respond with confidence."
},
{
icon: "⏱️",
title: "Autopilot Scheduling",
description:
"Set your rules once and let reminders run at the right interval and tone. Pause or approve any sequence whenever needed.",
benefit: "Save 10+ hours per month on repetitive AR admin."
},
{
icon: "🔌",
title: "QuickBooks & Xero Ready",
description:
"Import invoice data from CSV now and connect accounting tools as your workflow matures. No migration headaches required.",
benefit: "Switch in minutes, not weeks."
},
{
icon: "✨",
title: "Client-Safe Escalation Templates",
description:
"Use proven templates for first reminder through final notice, with language that protects client relationships. Built for agencies where reputation matters.",
benefit: "Stay professional while increasing response rates."
}
];

const steps = [
{
number: "01",
title: "Upload invoices",
description: "Import CSV or sync your AR feed in under 90 seconds.",
visual: "Icon suggestion: upload cloud with invoice stack"
},
{
number: "02",
title: "Pick your tone rules",
description: "Choose friendly, firm, or mixed voice in one click.",
visual: "Icon suggestion: sliders for tone and urgency"
},
{
number: "03",
title: "Launch and track results",
description: "Send reminders and watch days-late invoices shrink in real time.",
visual: "Icon suggestion: chart trending down with green cash badge"
}
];

const testimonials = [
{
name: "Ava Thompson",
role: "Founder",
company: "Brand strategy agency (12 people)",
photo: "Photo placeholder: Ava at a standing desk with client mood boards behind her",
quote:
"I almost skipped DunningPilot because I thought $149/month was another tool tax. In 30 days, we collected $18,400 that was sitting overdue and saved around 6 hours every week. It paid for itself in the first week."
},
{
name: "Marcus Lee",
role: "Operations Manager",
company: "Web development studio",
photo:
"Photo placeholder: Marcus in front of a sprint board, laptop open to AR dashboard",
quote:
"I expected a long setup and another workflow my team would ignore. We were fully live in about 12 minutes and had our first reply the same afternoon. The team actually uses it because it’s simple."
},
{
name: "Priya Nair",
role: "Fractional CFO",
company: "Finance consultancy serving 9 client agencies",
photo:
"Photo placeholder: Priya reviewing monthly cash reports at a conference table",
quote:
"My clients were anxious about sending follow-ups that felt too aggressive. DunningPilot gave us clean tone controls and reduced median days-late by 11 days across four accounts in eight weeks. Results were measurable and client-safe."
}
];

const pricingTiers = [
{
name: "Starter",
price: "$49",
annual: "$39/mo billed annually",
description: "Best for founders with low-to-mid invoice volume.",
cta: "Start Starter trial",
features: [
"Up to 50 invoices/month",
"1 workspace",
"1 user seat",
"AI reminder drafts",
"Weekly KPI summary"
],
socialProof: "Used by 600+ small agencies",
popular: false
},
{
name: "Pro",
price: "$149",
annual: "$119/mo billed annually",
description: "For teams that need automation and daily visibility.",
cta: "Start Pro trial",
features: [
"Up to 300 invoices/month",
"3 workspaces",
"3 user seats",
"Autopilot scheduling",
"Advanced reply triage",
"Daily cash acceleration dashboard",
"QuickBooks/Xero sync"
],
socialProof: "Most selected plan by growing teams",
popular: true
},
{
name: "Enterprise",
price: "$399",
annual: "$319/mo billed annually",
description: "For multi-client finance teams and larger operations.",
cta: "Talk to sales",
features: [
"Up to 2,000 invoices/month",
"10 workspaces",
"15 user seats",
"White-label reporting",
"SSO and audit logs",
"Priority SLA support"
],
socialProof: "Chosen by leading fractional CFO collectives",
popular: false
}
];

const pricingFaqs = [
{
q: "Is there a free trial?",
a: "Yes. Every plan includes a 14-day free trial so you can validate results before paying."
},
{
q: "Can I cancel anytime?",
a: "Yes. Plans are month-to-month and you can cancel in one click from your billing settings."
},
{
q: "What payment methods do you support?",
a: "We support major credit/debit cards and global payment methods through Paddle for tax-compliant billing."
}
];

const faqs = [
{
q: "How secure is our invoice and client data?",
a: "We use encryption in transit and at rest, strict account isolation, and role-based access controls. Only your approved team can view sensitive billing data."
},
{
q: "Do we keep ownership of our data?",
a: "Yes, always. Your invoices, message history, and exports are yours, and you can export or delete data whenever you choose."
},
{
q: "How hard is it to switch from QuickBooks or Xero reminders?",
a: "Switching is straightforward. Most teams import data and launch a first sequence in less than an hour with no downtime."
},
{
q: "How long does setup take for a real workflow?",
a: "Most customers are live in 15 minutes. The onboarding flow is built to deliver first value in a single session, not a week-long implementation."
},
{
q: "Will reminders sound generic or hurt client relationships?",
a: "No. DunningPilot uses tone rules based on invoice stage and lets you approve messaging before send, so communication stays professional and consistent."
},
{
q: "Can your tool improve deliverability?",
a: "Yes. We guide SPF/DKIM alignment and provide best-practice sending windows. That helps your reminders land in inboxes and get responses faster."
},
{
q: "What support do we get if we get stuck?",
a: "All plans include support, and Pro+ includes priority response. We also provide onboarding checklists and proven sequence templates."
},
{
q: "What if we do not get results?",
a: "You get a 14-day free trial and a 30-day money-back guarantee. If you complete setup and see no measurable improvement, we refund you."
}
];

export default function HomePage() {
const [hasConverted, setHasConverted] = useState(false);
const [showExitOffer, setShowExitOffer] = useState(false);
const [exitDismissed, setExitDismissed] = useState(false);
const [scrollDepth, setScrollDepth] = useState(0);

useEffect(() => {
function onScroll() {
const root = document.documentElement;
const total = root.scrollHeight - root.clientHeight;
const depth = total > 0 ? (window.scrollY / total) * 100 : 0;
setScrollDepth(depth);
}

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
return () => window.removeEventListener("scroll", onScroll);
}, []);

useEffect(() => {
if (hasConverted || exitDismissed || showExitOffer) return;
if (scrollDepth < 40) return;

function onMouseOut(event: MouseEvent) {
if (event.clientY <= 0) {
setShowExitOffer(true);
}
}

const timer = window.setTimeout(() => {
setShowExitOffer(true);
}, 18000);

document.addEventListener("mouseout", onMouseOut);

return () => {
window.clearTimeout(timer);
document.removeEventListener("mouseout", onMouseOut);
};
}, [hasConverted, exitDismissed, showExitOffer, scrollDepth]);

function handleConvert() {
setHasConverted(true);
setShowExitOffer(false);
}

function dismissExitOffer() {
setExitDismissed(true);
setShowExitOffer(false);
}

return (
<div className="min-h-screen bg-slate-950 text-slate-100 pb-20 md:pb-0">
<header className="glass fixed inset-x-0 top-0 z-50 border-b border-slate-800/70">
<nav
className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
aria-label="Primary navigation"
>
<a href="#hero" className="text-lg font-bold text-emerald-300">
DunningPilot
</a>

<div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
<a href="#features" className="transition hover:text-emerald-300">
Product
</a>
<a href="#pricing" className="transition hover:text-emerald-300">
Pricing
</a>
<a href="#faq" className="transition hover:text-emerald-300">
FAQ
</a>
<a href="#final-cta" className="transition hover:text-emerald-300">
Contact
</a>
</div>

<a
href="#hero-form"
className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300"
>
Start free trial
</a>
</nav>
</header>

<main className="mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
<FadeInSection id="hero" className="section-grid rounded-3xl px-4 py-10 sm:px-8 md:py-14">
<div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
<div>
<p className="mb-4 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
Built for agencies, studios, and bookkeeping teams
</p>
<h1 className="font-[var(--font-manrope)] text-4xl font-extrabold leading-tight text-white sm:text-5xl">
Get invoices paid 14 days faster without awkward chasing.
</h1>
<p className="mt-4 max-w-xl text-lg text-slate-300">
DunningPilot writes and schedules polite-but-firm follow-ups in your voice. You stay
in control with approval gates, so nothing sends without your confidence.
</p>

<div className="mt-6 max-w-xl">
<EmailCaptureForm
id="hero-form"
source="hero"
buttonText="Start collecting faster in 15 minutes"
microcopy="14-day free trial • No credit card required • Setup in under 15 minutes"
onSuccess={handleConvert}
/>
</div>

<div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
<span>✅ Used by 1,200+ finance operators</span>
<span>✅ 3,842 invoices recovered in the last 90 days</span>
<span>✅ Median setup time: 12 minutes</span>
</div>
</div>

<div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-5 shadow-2xl shadow-emerald-950/30">
<div
className="rounded-2xl border border-slate-700 bg-slate-950 p-4"
aria-label="DunningPilot dashboard preview"
role="img"
>
<p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
Live Collections Snapshot
</p>
<div className="mt-4 grid grid-cols-3 gap-3 text-center">
<div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
<p className="text-xs text-slate-400">0-15 days</p>
<p className="mt-1 text-lg font-bold text-white">$14,280</p>
</div>
<div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-3">
<p className="text-xs text-amber-200">16-30 days</p>
<p className="mt-1 text-lg font-bold text-amber-100">$9,460</p>
</div>
<div className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-3">
<p className="text-xs text-rose-200">31+ days</p>
<p className="mt-1 text-lg font-bold text-rose-100">$6,820</p>
</div>
</div>
<div className="mt-4 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3">
<p className="text-xs font-semibold text-emerald-200">
Recommended next action
</p>
<p className="mt-1 text-sm text-emerald-100">
Send Sequence B to 12 invoices over $2,000 due in 16-30 day bucket.
Projected cash recovery: $7,100 this week.
</p>
</div>
</div>
<p className="mt-4 text-sm text-slate-300">
<strong>Hero visual description:</strong> A dashboard screenshot showing overdue
invoices by aging bucket, AI-recommended follow-up actions, and projected cash
recovered over the next 7 days.
</p>
</div>
</div>
</FadeInSection>

<FadeInSection id="social-proof" className="mt-16 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
<p className="text-center text-sm font-semibold uppercase tracking-wide text-slate-300">
Trusted by 1,200+ agency founders, ops leaders, and finance partners
</p>
<div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
{logoPlaceholders.map((logo) => (
<div
key={logo}
className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-center text-xs text-slate-300"
aria-label={`${logo} logo placeholder`}
>
{logo}
</div>
))}
</div>
<p className="mt-4 text-center text-sm text-emerald-200">
Anchor metric: 3,842 overdue invoices converted to paid in the last 90 days.
</p>
</FadeInSection>

<FadeInSection id="pain-points" className="mt-16">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
If late payments are normal for you, this will feel familiar.
</h2>
<p className="mt-3 max-w-2xl text-slate-300">
These are the exact pain patterns we hear from agency teams every week.
</p>

<div className="mt-8 grid gap-5 md:grid-cols-3">
{painPoints.map((point) => (
<article
key={point.title}
className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5"
>
<p className="text-2xl" aria-hidden>
{point.icon}
</p>
<h3 className="mt-3 text-xl font-semibold text-white">{point.title}</h3>
<p className="mt-2 text-sm leading-6 text-slate-300">{point.description}</p>
<p className="mt-3 text-sm font-semibold text-rose-300">{point.impact}</p>
</article>
))}
</div>
</FadeInSection>

<FadeInSection id="solution" className="mt-16 rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-6 sm:p-8">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
The shift is immediate: from reactive chasing to controlled cashflow.
</h2>
<div className="mt-6 grid gap-4">
{transformations.map((item, index) => (
<div
key={item.before}
className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5"
>
<p className="text-sm font-semibold text-slate-300">Pain point {index + 1}</p>
<p className="mt-2 text-sm text-rose-200">{item.before}</p>
<p className="mt-2 text-sm font-semibold text-emerald-200">{item.after}</p>
</div>
))}
</div>
</FadeInSection>

<FadeInSection id="features" className="mt-16">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
Six features built for one outcome: faster payment.
</h2>
<p className="mt-3 max-w-3xl text-slate-300">
We focus on outcomes, not bloated menus. Every feature exists so your team collects cash
sooner with less effort.
</p>

<div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
{features.map((feature) => (
<article
key={feature.title}
className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5"
>
<p className="text-2xl" aria-hidden>
{feature.icon}
</p>
<h3 className="mt-3 text-lg font-semibold text-white">{feature.title}</h3>
<p className="mt-2 text-sm leading-6 text-slate-300">{feature.description}</p>
<p className="mt-3 text-sm font-semibold text-emerald-200">{feature.benefit}</p>
</article>
))}
</div>
</FadeInSection>

<FadeInSection id="how-it-works" className="mt-16 rounded-3xl border border-slate-800 bg-slate-900/45 p-6 sm:p-8">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
How it works in under 60 seconds
</h2>
<div className="mt-8 grid gap-5 md:grid-cols-3">
{steps.map((step) => (
<article
key={step.number}
className="rounded-2xl border border-slate-700 bg-slate-950/70 p-5"
>
<p className="text-sm font-bold text-emerald-300">Step {step.number}</p>
<h3 className="mt-2 text-xl font-semibold text-white">{step.title}</h3>
<p className="mt-2 text-sm text-slate-300">{step.description}</p>
<p className="mt-3 text-xs text-slate-400">{step.visual}</p>
</article>
))}
</div>
</FadeInSection>

<FadeInSection id="testimonials" className="mt-16">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
Real teams, different objections, measurable results
</h2>
<div className="mt-8 grid gap-5 md:grid-cols-3">
{testimonials.map((testimonial) => (
<article
key={testimonial.name}
className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5"
>
<div className="flex items-center gap-3">
<div
className="h-12 w-12 rounded-full border border-slate-600 bg-slate-800"
aria-hidden
/>
<div>
<p className="font-semibold text-white">{testimonial.name}</p>
<p className="text-sm text-slate-300">
{testimonial.role}, {testimonial.company}
</p>
</div>
</div>
<p className="mt-3 text-xs text-slate-400">{testimonial.photo}</p>
<p className="mt-4 text-sm leading-6 text-slate-200">“{testimonial.quote}”</p>
</article>
))}
</div>
</FadeInSection>

<FadeInSection id="pricing" className="mt-16">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
Pricing that scales with your invoice volume
</h2>
<p className="mt-3 text-slate-300">
Save 20% with annual billing. Every plan includes a 14-day free trial and no credit card
required.
</p>

<div className="mt-7 grid gap-5 lg:grid-cols-3">
{pricingTiers.map((tier) => (
<article
key={tier.name}
className={`rounded-2xl border p-6 ${
tier.popular
? "border-emerald-400 bg-emerald-400/10 shadow-xl shadow-emerald-950/30"
: "border-slate-800 bg-slate-900/50"
}`}
>
{tier.popular && (
<p className="mb-3 inline-flex rounded-full bg-emerald-400 px-3 py-1 text-xs font-bold text-emerald-950">
Most Popular
</p>
)}

<h3 className="text-2xl font-bold text-white">{tier.name}</h3>
<p className="mt-2 text-sm text-slate-300">{tier.description}</p>
<p className="mt-4 text-4xl font-extrabold text-white">{tier.price}</p>
<p className="mt-1 text-sm text-emerald-200">{tier.annual}</p>

<ul className="mt-5 space-y-2 text-sm text-slate-200">
{tier.features.map((feature) => (
<li key={feature} className="flex gap-2">
<span className="text-emerald-300">✓</span>
<span>{feature}</span>
</li>
))}
</ul>

<a
href="#final-cta-form"
className={`mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition ${
tier.popular
? "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
: "bg-slate-800 text-slate-100 hover:bg-slate-700"
}`}
>
{tier.cta} →
</a>
<p className="mt-2 text-center text-xs text-slate-400">{tier.socialProof}</p>
</article>
))}
</div>

<div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/8 p-5">
<p className="text-sm font-semibold text-emerald-100">
Risk reversal: 30-day money-back guarantee after trial
</p>
<p className="mt-1 text-sm text-slate-200">
If you complete setup and see no improvement in paid-after-reminder rate, we refund
your first payment.
</p>
</div>

<div className="mt-7 grid gap-4 md:grid-cols-3">
{pricingFaqs.map((faqItem) => (
<article
key={faqItem.q}
className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"
>
<h4 className="font-semibold text-white">{faqItem.q}</h4>
<p className="mt-2 text-sm text-slate-300">{faqItem.a}</p>
</article>
))}
</div>
</FadeInSection>

<FadeInSection id="faq" className="mt-16 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
Frequently asked questions
</h2>
<div className="mt-6 space-y-3">
{faqs.map((item) => (
<details
key={item.q}
className="group rounded-xl border border-slate-700 bg-slate-950/70 p-4"
>
<summary className="cursor-pointer list-none text-sm font-semibold text-white">
{item.q}
<span className="float-right text-emerald-300 group-open:hidden">+</span>
<span className="float-right hidden text-emerald-300 group-open:inline">−</span>
</summary>
<p className="mt-3 text-sm leading-6 text-slate-300">{item.a}</p>
</details>
))}
</div>
</FadeInSection>

<FadeInSection id="final-cta" className="mt-16 mb-14 rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-slate-900 to-slate-950 p-6 sm:p-8">
<h2 className="font-[var(--font-manrope)] text-3xl font-bold text-white sm:text-4xl">
Every late invoice this month is growth delayed next month.
</h2>
<p className="mt-3 max-w-3xl text-slate-300">
If you wait, the same overdue stack follows you into the next payroll cycle. Start now,
launch in minutes, and measure impact in days—not quarters.
</p>

<div className="mt-6 max-w-2xl">
<EmailCaptureForm
id="final-cta-form"
source="final-cta"
buttonText="Start your 14-day trial now"
microcopy="No credit card required • Cancel anytime • 30-day money-back guarantee"
onSuccess={handleConvert}
/>
</div>

<div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
<a
href="#how-it-works"
className="inline-flex items-center rounded-xl border border-slate-700 px-4 py-2 text-slate-200 transition hover:border-emerald-300 hover:text-emerald-200"
>
See it in action
</a>
<span className="text-slate-400">
Social proof: 92% of new customers send their first sequence on day one.
</span>
</div>
</FadeInSection>
</main>

<footer className="border-t border-slate-800 bg-slate-950/90">
<div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
<div>
<p className="text-lg font-bold text-emerald-300">DunningPilot</p>
<p className="mt-3 max-w-sm text-sm text-slate-300">
DunningPilot helps B2B service teams collect invoices faster with AI follow-up
automation and client-safe communication.
</p>
<p className="mt-4 text-xs text-slate-500">© {new Date().getFullYear()} DunningPilot, Inc. All rights reserved.</p>
</div>

<div>
<h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
Navigation
</h3>
<ul className="mt-3 space-y-2 text-sm text-slate-300">
<li>
<a href="#features" className="hover:text-emerald-300">
Product
</a>
</li>
<li>
<a href="#pricing" className="hover:text-emerald-300">
Pricing
</a>
</li>
<li>
<a href="#faq" className="hover:text-emerald-300">
FAQ
</a>
</li>
<li>
<a
href="https://medium.com/@dunningpilot"
target="_blank"
rel="noreferrer"
className="hover:text-emerald-300"
>
Blog
</a>
</li>
<li>
<a href="mailto:hello@dunningpilot.ai" className="hover:text-emerald-300">
Contact
</a>
</li>
</ul>
</div>

<div>
<h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
Follow
</h3>
<div className="mt-3 flex items-center gap-3">
<a
href="https://x.com/dunningpilot"
target="_blank"
rel="noreferrer"
aria-label="DunningPilot on X"
className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-emerald-300 hover:text-emerald-200"
>
<IconX />
</a>
<a
href="https://github.com/dunningpilot"
target="_blank"
rel="noreferrer"
aria-label="DunningPilot on GitHub"
className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-emerald-300 hover:text-emerald-200"
>
<IconGitHub />
</a>
<a
href="https://www.producthunt.com/products/dunningpilot"
target="_blank"
rel="noreferrer"
aria-label="DunningPilot on Product Hunt"
className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-emerald-300 hover:text-emerald-200"
>
<IconProductHunt />
</a>
<a
href="https://www.instagram.com/dunningpilot"
target="_blank"
rel="noreferrer"
aria-label="DunningPilot on Instagram"
className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-emerald-300 hover:text-emerald-200"
>
<IconInstagram />
</a>
</div>

<div className="mt-5 flex gap-4 text-sm text-slate-300">
<a href="#privacy-policy" className="hover:text-emerald-300">
Privacy Policy
</a>
<a href="#terms-of-service" className="hover:text-emerald-300">
Terms of Service
</a>
</div>

<p id="privacy-policy" className="mt-3 text-xs text-slate-500">
Privacy Policy: We collect only the information needed to deliver reminders and improve
collections performance. You can request data export or deletion at any time.
</p>
<p id="terms-of-service" className="mt-2 text-xs text-slate-500">
Terms of Service: Use of DunningPilot is month-to-month unless otherwise specified.
Customers remain responsible for final approval of collection communications.
</p>
</div>
</div>
</footer>

<div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-700 bg-slate-950/95 p-3 md:hidden">
<a
href="#hero-form"
className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-emerald-950"
>
Start saving 10 hours/month — free for 14 days →
</a>
</div>

{showExitOffer && !hasConverted && (
<div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/80 p-4">
<div className="w-full max-w-xl rounded-2xl border border-emerald-400/30 bg-slate-900 p-5 sm:p-6">
<h3 className="font-[var(--font-manrope)] text-2xl font-bold text-white">
Before you go: get our proven 7-email follow-up sequence
</h3>
<p className="mt-2 text-sm text-slate-300">
It’s the exact sequence many customers use to recover overdue invoices in the first 14
days. Free instant access.
</p>

<div className="mt-4">
<EmailCaptureForm
source="exit-intent"
buttonText="Send me the sequence"
microcopy="Free template pack • No spam • Unsubscribe anytime"
onSuccess={handleConvert}
/>
</div>

<button
onClick={dismissExitOffer}
className="mt-3 text-sm text-slate-400 transition hover:text-slate-200"
aria-label="Dismiss exit offer"
>
No thanks, I’ll keep doing manual follow-ups
</button>
</div>
</div>
)}
</div>
);
}

function IconX() {
return (
<svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
<path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.2l-4.9-6.4L6.5 22H3.4l7.3-8.4L.8 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L6.1 3.9H4.3L17.8 20Z" />
</svg>
);
}

function IconGitHub() {
return (
<svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
<path d="M12 .5C5.7.5.7 5.6.7 11.9c0 5 3.2 9.3 7.7 10.8.6.1.8-.3.8-.6v-2.2c-3.1.7-3.8-1.5-3.8-1.5-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.8 1.2 1.8 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.2-5.2-5.6 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 .9a10 10 0 0 1 5.4 0c2.1-1.2 3-.9 3-.9.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.4-2.6 5.3-5.2 5.6.4.3.8 1 .8 2.1v3.1c0 .3.2.7.8.6a11.3 11.3 0 0 0 7.7-10.8C23.3 5.6 18.2.5 12 .5Z" />
</svg>
);
}

function IconProductHunt() {
return (
<svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
<path d="M12 0a12 12 0 1 0 .001 24A12 12 0 0 0 12 0Zm0 4.2c2.9 0 5.1 2 5.1 4.8 0 2.8-2.2 4.8-5.1 4.8H9.6v4H7V4.2H12Zm-.1 7.3c1.4 0 2.4-1 2.4-2.5s-1-2.5-2.4-2.5H9.6v5h2.3Z" />
</svg>
);
}

function IconInstagram() {
return (
<svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
<path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 1.8A3.7 3.7 0 0 0 3.8 7.5v9a3.7 3.7 0 0 0 3.7 3.7h9a3.7 3.7 0 0 0 3.7-3.7v-9a3.7 3.7 0 0 0-3.7-3.7h-9Zm9.6 1.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
</svg>
);
}