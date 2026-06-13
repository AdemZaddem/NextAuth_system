"use server"

import { signIn, signOut } from "@/auth"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export const register = async(data:{
    name:string,
    email:string,
    password:string
}) => {
    const existingUser = await prisma.user.findUnique({
        where:{email:data.email}
    })

    if(existingUser)return{error:'User already exists'}

    const hashedPassword = await bcrypt.hash(data.password,10)

    await prisma.user.create({
        data:{
            name:data.name,
            email:data.email,
            password:hashedPassword
        }
    })

    await signIn("credentials",{
        email:data.email,
        password:data.password,
        redirectTo:"/dashboard"
    })
}

export const login = async(data:{
    email:string
    password:string
}) => {
    await signIn('credentials',{
        email:data.email,
        password:data.password,
        redirectTo:"/dashboard"
    })
}

export const logout = async()=>{
    await signOut({redirectTo:'/'})
}

