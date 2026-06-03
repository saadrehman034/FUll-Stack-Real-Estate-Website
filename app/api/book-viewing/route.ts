import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const BookingSchema = z.object({
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  propertyInterest: z.string().min(1),
  preferredDate: z.string().min(1),
  preferredTime: z.string().min(1),
  viewingType: z.enum(['in-person', 'virtual']),
  message: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = BookingSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const data = parsed.data

    console.log('=== NEW VIEWING BOOKING ===')
    console.log(`Name: ${data.firstName} ${data.lastName}`)
    console.log(`Email: ${data.email}`)
    console.log(`Phone: ${data.phone}`)
    console.log(`Property Interest: ${data.propertyInterest}`)
    console.log(`Date: ${data.preferredDate} at ${data.preferredTime}`)
    console.log(`Viewing Type: ${data.viewingType}`)
    console.log(`Notes: ${data.message || 'None'}`)
    console.log(`Received: ${new Date().toISOString()}`)
    console.log('===========================')

    await new Promise((resolve) => setTimeout(resolve, 700))

    return NextResponse.json(
      {
        success: true,
        message: 'Your viewing has been booked. A confirmation email will be sent shortly.',
        reference: `PEV-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error. Please try again.' },
      { status: 500 }
    )
  }
}
