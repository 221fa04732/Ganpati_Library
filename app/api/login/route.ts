import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/db/server";

export async function GET(){
    try{
        //const userData = await req.json();

        const supabase =await createServerSupabase();
        const {data : user_data, error: user_error} = await supabase.from('admin').select('*');

        return NextResponse.json({
            user_data
        }, {status : 200})
    }
    catch(err){

    }
}   