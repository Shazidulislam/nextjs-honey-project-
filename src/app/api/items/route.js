import dbConnect from "@/lib/dbConnect"
import { revalidatePath } from "next/cache"

export async function GET() {
  const data = await dbConnect("practice_data").find().toArray()
  return Response.json(data)
}


export async function POST(req) {
 
  const data = await req.json()
  const result =  await dbConnect("saveHoneyData").insertOne(data)
//   revalidatePath("/products")
console.log(result)
  return Response.json(result)
}


