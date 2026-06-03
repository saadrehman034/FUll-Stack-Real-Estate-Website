import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const ContactSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  propertyInterest: z.string().min(1, 'Please select an interest'),
  budgetRange: z.string().optional(),
  message: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = ContactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Log inquiry server-side (in production: send email, save to DB, notify CRM)
    console.log('=== NEW PRESTIGE ESTATES INQUIRY ===')
    console.log(`Name: ${data.firstName} ${data.lastName}`)
    console.log(`Email: ${data.email}`)
    console.log(`Phone: ${data.phone || 'Not provided'}`)
    console.log(`Interest: ${data.propertyInterest}`)
    console.log(`Budget: ${data.budgetRange || 'Not specified'}`)
    console.log(`Message: ${data.message || 'No message'}`)
    console.log(`Received: ${new Date().toISOString()}`)
    console.log('====================================')

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 600))

    return NextResponse.json(
      {
        success: true,
        message: 'Your inquiry has been received. An advisor will contact you within 24 hours.',
        reference: `PE-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error. Please try again.' },
      { status: 500 }
    )
  }
}
