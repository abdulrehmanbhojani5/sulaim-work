import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { appointmentSchema } from "@/lib/validations";
import { Appointment } from "@/models/Appointment";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);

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

    const appointment = await Appointment.create({
      ...parsed.data,
      email: parsed.data.email || "",
      message: parsed.data.message || "",
      status: "pending",
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Appointment request received. Our team will contact you shortly to confirm.",
        id: appointment._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/appointments", error);
    return NextResponse.json(
      {
        error:
          "Unable to save appointment right now. Please try again or contact the clinic by phone.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const allowed = ["pending", "confirmed", "cancelled", "completed"] as const;
    type Status = (typeof allowed)[number];
    const filter: { status?: Status } = {};
    if (status && (allowed as readonly string[]).includes(status)) {
      filter.status = status as Status;
    }

    const appointments = await Appointment.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, appointments });
  } catch (error) {
    console.error("GET /api/appointments", error);
    return NextResponse.json(
      { error: "Unable to fetch appointments" },
      { status: 500 }
    );
  }
}
