import { NextRequest, NextResponse} from "next/server";
import { getUser } from "@/utils/authentication";
import OrderCreationRequestSchema from "@/types/dto/orderCreationRequest";
import { getFirstError } from "@/utils/getFirstZodError";

export async function POST(request: NextRequest){

    const user = await getUser(request)

    console.log(user)

    const body = await request.json()

    const validationResult = OrderCreationRequestSchema.safeParse(body)

    if(!validationResult.success){
        const message = getFirstError(validationResult.error)

        return NextResponse.json(
            {
                message: message
            },
            {
                status: 400
            }
        )
    }

}