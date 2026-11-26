import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { contactSchema } from "@/lib/validations";
import { ContactMessage } from "@/models/ContactMessage";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    await connectDB();

    const contact = await ContactMessage.create({
      ...parsed.data,
      email: parsed.data.email || "",
      subject: parsed.data.subject || "Website enquiry",
      status: "new",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you. Your message has been sent. We will get back to you soon.",
        id: contact._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact", error);
    return NextResponse.json(
      {
        error:
          "Unable to send message right now. Please try again or contact the clinic by phone.",
      },
      { status: 500 }
    );
  }
}
