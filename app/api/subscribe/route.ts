import { NextResponse } from "next/server";

type SubscribePayload = {
email?: string;
name?: string;
source?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
let body: SubscribePayload;

try {
body = (await request.json()) as SubscribePayload;
} catch {
return NextResponse.json(
{ success: false, error: "Invalid JSON payload." },
{ status: 400 }
);
}

const email = (body.email ?? "").trim().toLowerCase();
const name = (body.name ?? "").trim();
const source = (body.source ?? "unknown").trim();

if (!email || !EMAIL_REGEX.test(email)) {
return NextResponse.json(
{ success: false, error: "Please provide a valid email address." },
{ status: 400 }
);
}

console.log("[DunningPilot subscribe]", {
name,
email,
source,
createdAt: new Date().toISOString()
});

return NextResponse.json({
success: true,
message: "Subscribed successfully."
});
}