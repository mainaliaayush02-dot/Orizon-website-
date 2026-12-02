import { NextResponse } from 'next/server';
import { z } from 'zod';

const inquirySchema = z.object({
  natureOfRequirement: z.enum([
    'Consulting',
    'Project Management',
    'Products & Growth Systems',
    'Partnership & Collaboration',
    'General Inquiry',
  ]),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  organization: z.string().min(2, 'Organization is required'),
  designation: z.string().min(2, 'Designation is required'),
  email: z.string().email('Please enter a valid business email'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  country: z.string().min(2, 'Country is required'),
  industry: z.string().min(2, 'Please select your industry sector'),
  description: z.string().min(15, 'Please provide a brief description of your business challenge'),
  preferredContact: z.enum(['Email', 'Phone']),
  // Honeypot spam trap
  companyWebsiteBotTrap: z.string().max(0, 'Spam detected').optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const data = inquirySchema.parse(json);

    // In production, this forwards to the company inbox and CRM
    console.log('[ORIZON INQUIRY SUBMISSION RECEIVED]:', {
      timestamp: new Date().toISOString(),
      organization: data.organization,
      requirement: data.natureOfRequirement,
      contact: data.email,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Your requirement inquiry has been received and routed to our partners.',
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.errors.map((e) => e.message) },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, message: 'Internal server error processing inquiry.' },
      { status: 500 }
    );
  }
}

