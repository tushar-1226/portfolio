import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { contactEmail } from '@/lib/site';

const MAX_REQUESTS_PER_WINDOW = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 40;
const MAX_MESSAGE_LENGTH = 5_000;

const requestLog = new Map<string, number[]>();

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function isRateLimited(identifier: string) {
    const now = Date.now();
    const recentRequests = (requestLog.get(identifier) || []).filter(
        (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
    );

    if (recentRequests.length >= MAX_REQUESTS_PER_WINDOW) {
        requestLog.set(identifier, recentRequests);
        return true;
    }

    recentRequests.push(now);
    requestLog.set(identifier, recentRequests);
    return false;
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const email = typeof body.email === 'string' ? body.email.trim() : '';
        const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
        const message = typeof body.message === 'string' ? body.message.trim() : '';
        const method = body.method;
        const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
        const forwardedFor = request.headers.get('x-forwarded-for');
        const identifier = forwardedFor?.split(',')[0]?.trim() || 'unknown';

        if (honeypot) {
            return NextResponse.json({ success: true }, { status: 200 });
        }

        if (isRateLimited(identifier)) {
            return NextResponse.json(
                { error: 'Too many messages. Please try again in a few minutes.' },
                { status: 429 }
            );
        }

        if (method !== 'email') {
            return NextResponse.json({ error: 'Unsupported contact method' }, { status: 400 });
        }

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required' },
                { status: 400 }
            );
        }

        if (
            name.length > MAX_NAME_LENGTH ||
            email.length > MAX_EMAIL_LENGTH ||
            phone.length > MAX_PHONE_LENGTH ||
            message.length > MAX_MESSAGE_LENGTH
        ) {
            return NextResponse.json({ error: 'One or more fields are too long' }, { status: 400 });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { error: 'Enter a valid email address' },
                { status: 400 }
            );
        }

        // Check if API key is configured
        if (!process.env.RESEND_API_KEY) {
            console.error('RESEND_API_KEY is not configured');
            return NextResponse.json(
                { error: `Email service is currently unavailable. Please email ${contactEmail} directly.` },
                { status: 503 }
            );
        }

        // Initialize Resend only when needed
        const resend = new Resend(process.env.RESEND_API_KEY);

        // Send email using Resend
        const { data, error } = await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
            to: process.env.CONTACT_EMAIL || contactEmail,
            replyTo: email,
            subject: `Portfolio Contact from ${escapeHtml(name)}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
            ${phone ? `<p style="margin: 10px 0;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
            <p style="margin: 10px 0;"><strong>Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 4px; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
          <p style="color: #666; font-size: 12px;">This email was sent from your portfolio contact form via Email method.</p>
        </div>
      `,
        });

        if (error) {
            console.error('Resend error:', error);
            return NextResponse.json({ 
                error: `Failed to send email. Please contact ${contactEmail} directly.`,
            }, { status: 500 });
        }

        console.log('Email sent successfully:', data);
        return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
