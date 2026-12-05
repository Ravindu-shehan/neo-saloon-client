import { NextRequest} from "next/server";
import { getUser } from "@/utils/authentication";

export async function POST(request: NextRequest){

    const user = await getUser(request)

    console.log(user)

    if(user===null){
        
    }

}