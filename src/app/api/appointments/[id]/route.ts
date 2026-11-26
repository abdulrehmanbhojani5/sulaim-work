import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { appointmentStatusSchema } from "@/lib/validations";
import { Appointment } from "@/models/Appointment";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid appointment id" }, { status: 400 });
    }

    const body = await request.json();
    const parsed = appointmentStatusSchema.safeParse(body);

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

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      {
        status: parsed.data.status,
        ...(parsed.data.adminNotes !== undefined
          ? { adminNotes: parsed.data.adminNotes }
          : {}),
      },
      { new: true }
    );

    if (!appointment) {
      return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, appointment });
  } catch (error) {
    console.error("PATCH /api/appointments/[id]", error);
    return NextResponse.json(
      { error: "Unable to update appointment" },
      { status: 500 }
    );
  }
}
