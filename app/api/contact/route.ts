import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  source: z.string().optional(),
  metadata: z.object({
    userAgent: z.string().optional(),
    ipAddress: z.string().optional(),
    referrer: z.string().optional(),
  }).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = contactSchema.parse(body)

    // Get client IP and user agent
    const ipAddress = request.headers.get("x-forwarded-for") || 
                     request.headers.get("x-real-ip") || 
                     "unknown"
    
    const userAgent = request.headers.get("user-agent") || "unknown"
    const referrer = request.headers.get("referer") || "unknown"

    // Prepare message data
    const messageData = {
      ...validatedData,
      metadata: {
        ...validatedData.metadata,
        userAgent,
        ipAddress,
        referrer,
        timestamp: new Date().toISOString(),
      },
    }

    // In a real application, you would save to database here
    // For now, we'll just log and simulate success
    console.log("New contact message:", messageData)

    // Simulate database save
    // await prisma.message.create({
    //   data: {
    //     name: validatedData.name,
    //     email: validatedData.email,
    //     subject: validatedData.subject,
    //     message: validatedData.message,
    //     source: validatedData.source || "contact_form",
    //     metadata: messageData.metadata,
    //   },
    // })

    // Send notification email (in production)
    // await sendNotificationEmail(messageData)

    return NextResponse.json(
      { 
        success: true, 
        message: "Thank you for your message! We'll get back to you within 24 hours." 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Contact form error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Please check your input and try again.",
          errors: error.errors 
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { 
        success: false, 
        message: "Something went wrong. Please try again later." 
      },
      { status: 500 }
    )
  }
}
