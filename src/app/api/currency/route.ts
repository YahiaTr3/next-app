
import connectDB from "@/lib/config";
import currencyModel from "@/models/currencyModel";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        await connectDB();
        const currencies = await currencyModel.find();
        console.log(currencies);

        if (!currencies || currencies.length === 0) {
            return NextResponse.json(
                { error: "No currencies found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ currencies }, { status: 200 });
    } catch (error) {
        console.error("Error fetching currencies:", error);
        return NextResponse.json(
            { error: "Failed to fetch currencies" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        await connectDB();
        const body = await request.json();

        const { code, name, flag } = body;

        if (!code || !name || !flag) {
            return NextResponse.json(
                { error: "code, name and flag are required" },
                { status: 400 }
            );
        }

        const newCurrency = await currencyModel.create({ code, name, flag });
        return NextResponse.json(newCurrency, { status: 201 });
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || "Failed to create currency" },
            { status: 500 }
        );
    }
}
