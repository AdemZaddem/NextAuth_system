export const GET = (request:Request) =>{
    const {searchParams} = new URL(request.url)
    const category = searchParams.get('category')
    const limit = searchParams.get('limit')

    return Response.json({category,limit})
}

export const POST = async(request:Request) =>{
    const body = await request.json()
}


export const PUT = () =>{
    
}

export const DELETE = () =>{
    
}