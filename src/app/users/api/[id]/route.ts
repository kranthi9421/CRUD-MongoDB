import { NextResponse } from "next/server";
import { User } from "../route";
// wherever you keep the schema file

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  // Mongoose automatically casts string to ObjectId
  const user = await User.findById(id);

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json(user);
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await req.json();

    const updatedUser = await User.findByIdAndUpdate(id, body, { new: true,overwrite: true});
    if (!updatedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: "Failed to update user" },
      { status: 500 }
    );
  }
}


export async function DELETE(req:Request,{params}:{params : {id:string}}){
    
      const {id} = params
      const deletedUser = await User.findByIdAndDelete(id)
      if(!deletedUser){
        return NextResponse.json({error:"User not found"},{status:404}) 
      }
    
}