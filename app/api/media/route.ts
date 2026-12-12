import {NextRequest} from "next/server";

export async function POST(request : NextRequest) {

    const formData = await request.formData()

    const file = formData.get("file")

    console.log(file)
}