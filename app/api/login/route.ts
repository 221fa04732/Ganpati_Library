import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/db/server";
import jwt from 'jsonwebtoken';
import { createHash } from 'node:crypto';

export async function POST(req : NextRequest){
    try{
        const userData = await req.json();
        const userName = userData.userName;
        const password = userData.password;
        const hashPassword = createHash('sha256').update( password, 'utf8').digest('hex');

        const supabase =await createServerSupabase();

        const {data : user_data, error: user_error} = await supabase.from('admin').select('*').eq('userName', userName).eq('password', hashPassword);

        if(user_error || user_data.length<=0){
            throw new Error();
        }

        const token = jwt.sign({user_data} , process.env.JWT_SECRET!, { expiresIn: '1d' });

        const response = NextResponse.json(
            { msg: "Login successful" },
            { status: 200 }
        );

        response.cookies.set('GL_Token', token, {
            httpOnly: true, // Prevents client-side JS (XSS) from reading the token
            secure: process.env.NODE_ENV === 'production', // HTTPS only in production
            sameSite: 'lax', // Protects against CSRF while allowing normal navigation
            path: '/', // Makes the cookie available across all routes (/dashboard, /seat, etc.)
            maxAge: 60 * 60 * 24, // 1 day in seconds
        });

        return response;
    }
    catch(err){
        return NextResponse.json({
            msg : "server Error"
        }, {status : 500})
    }
}   