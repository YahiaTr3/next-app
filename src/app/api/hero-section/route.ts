import connectDB from "@/lib/config";
import Hero from "@/models/heroSectionModel";
// import Hero from "@/models/heroSectionModel";

import { NextResponse } from "next/server";
export async function GET() {
  try {
    await connectDB();
    const hero = await Hero.findOne();
    console.log(hero);
    if (!hero) {
      return NextResponse.json(
        { error: "No hero section found" },
        { status: 404 }
      );

    }

      return NextResponse.json(hero, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch hero" }, { status: 500 });
    }
  }

export async function POST(request: Request) {
    try {
      await connectDB();
      const body = await request.json();
      const { slides } = body;

      if (!slides || !Array.isArray(slides) || slides.length === 0) {
        return NextResponse.json(
          { error: "slides field is required and must be an array" },
          { status: 400 }
        );
      }

      const hero = await Hero.findOneAndUpdate(
        {},
        { slides },
        { upsert: true, new: true }
      );

      return NextResponse.json(hero, { status: 201 });
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message || "Failed to create hero" },
        { status: 500 }
      );
    }
  }
