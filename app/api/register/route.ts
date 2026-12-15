import { connectDB } from "@/lib/db";
import users from "@/models/userModel"
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

//export register function :POST

export async function POST(req:NextRequest){
    try{
        await connectDB()
        const {name,email,password}= await req.json()
        if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string" || !name.trim() || !email.trim() || !password) {
            return NextResponse.json({message: "Name, email, and password are required", data: {}}, {status: 400})
        }

        const existingUser = await users.findOne({email})
        if(existingUser){
            return NextResponse.json({message: "User already exists" ,data:{}},{ status :409})
        }else{
            const encryptPassword= await bcrypt.hash(password,10)
            const newUser= await users.create({
                name,email,password: encryptPassword
            })
            return NextResponse.json({
                message: "User registered successfully",
                data: {id: newUser._id, name: newUser.name, email: newUser.email}
            }, {status: 201})
        }

    }catch(err){
        console.log(err);
        return NextResponse.json({message: "Registration failed", data: {}}, {status: 500})
        
    }
}