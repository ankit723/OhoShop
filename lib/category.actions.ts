'use server'

import { redirect } from "next/navigation"
import prisma from "./prisma"
import { error } from "node:console"

export const createCategoryAction = async(prevState: any, fomrdata: FormData)=>{
    const name = fomrdata.get("name") as string

    await prisma.category.create({data:{
        name
    }})

    return redirect("/admin/categories")
}   



export const getAllCategoriesAction = async()=>{
    return await prisma.category.findMany({})
}

export const getCategoryByIdAction = async(id: number)=>{
    const category = await prisma.category.findUnique({where:{id}})
    return category
}


export const updateCategoryAction = async(prevState: any, fomrdata: FormData)=>{
    const id = Number(fomrdata.get("id"))
    const name = fomrdata.get("name") as string

    await prisma.category.update({where: {id},data:{
        name
    }})

    return redirect("/admin/categories")
}   


export const deleteCategoryAction = async(formData: FormData)=>{
    const id = Number(formData.get("id"))
    if(await prisma.product.findFirst({where:{category_id: id}})) return

    await prisma.category.delete({where: {id}})

    return redirect("/admin/categories")
}