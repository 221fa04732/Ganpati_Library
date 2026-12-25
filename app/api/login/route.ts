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

        const token = jwt.sign({user_data} , process.env.JWT_SECRET!);

        return NextResponse.json({
            token : token
        }, {status : 200})
    }
    catch(err){
        return NextResponse.json({
            msg : "server Error"
        }, {status : 500})
    }
}   