import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const analyticsSchema = z.object({
  event: z.string(),
  category: z.string().optional(),
  properties: z.record(z.any()).optional(),
  sessionId: z.string().optional(),
  userId: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = analyticsSchema.parse(body)

    // Get client information
    const ipAddress = request.headers.get("x-forwarded-for") || 
                     request.headers.get("x-real-ip") || 
                     "unknown"
    
    const userAgent = request.headers.get("user-agent") || "unknown"
    const url = request.headers.get("referer") || "unknown"

    // Prepare analytics data
    const analyticsData = {
      ...validatedData,
      ipAddress,
      userAgent,
      url,
      timestamp: new Date().toISOString(),
    }

    // In a real application, you would save to database here
    console.log("Analytics event:", analyticsData)

    // Simulate database save
    // await prisma.analytics.create({
    //   data: analyticsData,
    // })

    return NextResponse.json(
      { success: true },
      { status: 200 }
    )
  } catch (error) {
    console.error("Analytics tracking error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Invalid analytics data",
          errors: error.errors 
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { 
        success: false, 
        message: "Analytics tracking failed" 
      },
      { status: 500 }
    )
  }
}
