import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const response = NextResponse.redirect(
        new URL("/admin/login", req.url)
    )

    response.cookies.delete("token")

    return response
}