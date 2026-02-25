import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
subsets: ["latin"],
variable: "--font-inter",
display: "swap"
});

const manrope = Manrope({
subsets: ["latin"],
variable: "--font-manrope",
display: "swap"
});

const organizationSchema = {
"@context": "https://schema.org",
"@type": "Organization",
name: "DunningPilot",
url: "https://dunningpilot.ai",
logo: "https://dunningpilot.ai/logo.png",
sameAs: [
"https://x.com/dunningpilot",
"https://www.producthunt.com/products/dunningpilot",
"https://github.com/dunningpilot",
"https://www.instagram.com/dunningpilot"
],
description:
"DunningPilot helps agencies and service teams collect invoices faster with AI-powered follow-up workflows."
};

const productSchema = {
"@context": "https://schema.org",
"@type": "SoftwareApplication",
name: "DunningPilot",
applicationCategory: "BusinessApplication",
operatingSystem: "Web",
description:
"AI invoice reminder software for agencies that reduces days-late invoices and saves hours of manual follow-up every week.",
offers: [
{
"@type": "Offer",
name: "Starter",
price: "49",
priceCurrency: "USD"
},
{
"@type": "Offer",
name: "Pro",
price: "149",
priceCurrency: "USD"
},
{
"@type": "Offer",
name: "Enterprise",
price: "399",
priceCurrency: "USD"
}
]
};

const faqSchema = {
"@context": "https://schema.org",
"@type": "FAQPage",
mainEntity: [
{
"@type": "Question",
name: "Is our invoice data secure?",
acceptedAnswer: {
"@type": "Answer",
text: "Yes. Data is encrypted in transit and at rest. Each account is isolated and only your authorized team can access your records."
}
},
{
"@type": "Question",
name: "Do we keep ownership of our data?",
acceptedAnswer: {
"@type": "Answer",
text: "Absolutely. You own your invoices, communication history, and exports. You can export or delete your data at any time."
}
},
{
"@type": "Question",
name: "How long does setup take?",
acceptedAnswer: {
"@type": "Answer",
text: "Most teams launch their first reminder sequence in 15 minutes. CSV import and tone setup are designed to be completed in one session."
}
},
{
"@type": "Question",
name: "Can we switch from QuickBooks or Xero reminders?",
acceptedAnswer: {
"@type": "Answer",
text: "Yes. DunningPilot imports your invoice data and starts with your current workflow. Most customers migrate in under one hour without downtime."
}
},
{
"@type": "Question",
name: "Will AI-generated emails sound robotic?",
acceptedAnswer: {
"@type": "Answer",
text: "No. DunningPilot adapts to your brand voice and client relationship history, then gives you approval control before anything sends."
}
},
{
"@type": "Question",
name: "Can we cancel any time?",
acceptedAnswer: {
"@type": "Answer",
text: "Yes. Plans are month-to-month and you can cancel in one click. There are no long-term contracts on Starter or Pro."
}
},
{
"@type": "Question",
name: "Do you offer support during onboarding?",
acceptedAnswer: {
"@type": "Answer",
text: "Yes. Every plan includes onboarding guidance, and Pro+ customers receive priority support for setup and workflow optimization."
}
},
{
"@type": "Question",
name: "What if we do not see results?",
acceptedAnswer: {
"@type": "Answer",
text: "You get a 14-day free trial plus a 30-day money-back guarantee. If your team follows setup and sees no measurable improvement, we refund you."
}
}
]
};

export const metadata: Metadata = {
metadataBase: new URL("https://dunningpilot.ai"),
title: "Invoice Reminder Software for Agencies | DunningPilot",
description:
"AI invoice follow-up software for agencies. Collect payments up to 14 days faster—start your 14-day free trial, no credit card required.",
keywords: [
"invoice reminder software",
"accounts receivable automation for agencies",
"reduce days sales outstanding",
"late invoice follow up tool",
"cash flow collection software"
],
openGraph: {
title: "Invoice Reminder Software for Agencies | DunningPilot",
description:
"Collect invoices up to 14 days faster with AI-powered follow-ups your clients actually respond to.",
url: "https://dunningpilot.ai",
siteName: "DunningPilot",
type: "website",
images: [
{
url: "/og-dunningpilot.png",
width: 1200,
height: 630,
alt: "DunningPilot dashboard showing overdue invoices dropping and cash collected rising"
}
]
},
twitter: {
card: "summary_large_image",
title: "Invoice Reminder Software for Agencies | DunningPilot",
description:
"Get paid up to 14 days faster with AI follow-ups. Start your 14-day free trial today.",
images: ["/og-dunningpilot.png"]
},
robots: {
index: true,
follow: true
}
};

export const viewport: Viewport = {
width: "device-width",
initialScale: 1,
themeColor: "#020617"
};

export default function RootLayout({
children
}: Readonly<{
children: React.ReactNode;
}>) {
const structuredData = [organizationSchema, productSchema, faqSchema];

return (
<html lang="en" className={`${inter.variable} ${manrope.variable}`}>
<head>
<link rel="icon" href="/favicon.ico" sizes="any" />
<meta name="apple-mobile-web-app-title" content="DunningPilot" />
</head>
<body className="font-[var(--font-inter)] antialiased">
{children}
<script
type="application/ld+json"
dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
/>
</body>
</html>
);
}