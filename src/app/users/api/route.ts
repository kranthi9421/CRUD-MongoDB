import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { error } from "console";


mongoose.connect("mongodb://localhost:27017/schools")


// ✅ Define Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

// ✅ Create Model
export const User = mongoose.models.students || mongoose.model("students", userSchema);


export async function GET() {
  return NextResponse.json(await User.find());
}


export async function POST(req: Request) {
  try {
    const body =  await req.json()
    const newUser = await User.create(body);
    return NextResponse.json(newUser,{status:201})

  }catch(err:any){
    return NextResponse.json({error:"Failed to create user"},{status:500})
  }
}