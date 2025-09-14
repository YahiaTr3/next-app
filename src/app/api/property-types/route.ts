import connectDB from "@/lib/config";
import propertyModel from "@/models/propertyModel";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        await connectDB();
        const types = await propertyModel.find();
        return NextResponse.json(types, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch property types" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        await connectDB();
        const { name } = await request.json();

        if (!name) {
            return NextResponse.json({ error: "Name is required" }, { status: 400 });
        }

        const type = await propertyModel.create({ name });
        return NextResponse.json(type, { status: 201 });
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || "Failed to create property type" },
            { status: 500 }
        );
    }
}
