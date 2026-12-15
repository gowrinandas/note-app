
import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import notes from "@/models/noteModel"



// POST:add notes to DB

export async function POST(req: NextRequest) {
    try{
        await connectDB()
        const body= await req.json()
        const newNote = await notes.create(body)
        return NextResponse.json(newNote, {status: 201})
    } catch (err){
        console.log(err);
        return NextResponse.json("Somehing went wrong",{status: 500})
        
    }
}



// GET:GET notes from DB

export async function GET() {
    try{
        await connectDB()
        const allNotes = await notes.find()
        return NextResponse.json(allNotes, {status: 200})
    } catch (err){
        console.log(err);
        return NextResponse.json("Somehing went wrong",{status: 500})
        
    }
}