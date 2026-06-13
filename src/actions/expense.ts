import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export const getExpenses = async()=>{
    const session = await auth()
    if(!session?.user?.id) return []

    return await prisma.expenses.findMany({
        where:{userId:Number(session.user.id)}
    })
}


export const getExpense = async(id:number)=>{
    const session = await auth()
    if(!session?.user?.id) return null
    return await prisma.expenses.findUnique({
        where:{id,userId:Number(session.user.id)}
    })
}


export const createExpense = async(data:{
    title:string,
    amount:number,
    category:string
}) =>{
    const session = await auth()
    if(!session?.user?.id)return {error:'Not authenticated'}

    await prisma.expenses.create({
        data:{
            ...data,
            userId:Number(session.user.id)
        }
    })

    revalidatePath('/dashboard/expenses')
}


export const updateExpense = async (id:number,data:{title?:string;amount?:number;category?:string})=>{
    const session = await auth()
    if(!session?.user?.id)return {error:'Not authenticated'}

    await prisma.expenses.update({
        where:{id,userId:Number(session.user.id)},
        data
    })

    revalidatePath('/dashboard/expenses')
}


export const deleteExpense = async(id:number)=>{
    const session = await auth()
    if(!session?.user?.id)return {error:'Not authenticated'}

    await prisma.expenses.delete({
        where:{id,userId:Number(session.user.id)}
    })

    revalidatePath('/dashboard/expenses')
}