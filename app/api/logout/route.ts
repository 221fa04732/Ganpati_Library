import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
    console.log("hii")
    try{
        const cookieStore = await cookies();
        cookieStore.delete("GL_Token");

        return NextResponse.json(
            { message: "Logged out" },
            { status : 200}
        );
    }
    catch(err){
        return NextResponse.json(
            { message: "Server Error" },
            { status : 500}
        );
    }
}
