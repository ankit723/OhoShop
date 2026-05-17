'use server'

import { P_STATUS } from "@/app/generated/prisma/enums"
import { writeFile } from "fs/promises"
import { redirect } from "next/navigation"
import path from "path"
import prisma from "./prisma"

export const createProductActions = async (prevState: any, formData: FormData) => {
    const image = formData.get("image") as File

    let imagePath = null

    if(image){
        const MAX_SIZE = 5 * 1024 * 1024;
        if (image.size > MAX_SIZE) {
            return {
            success: false,
            error: "Image size cannot exceed 5 MB",
            };
        }
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        const fileName = `${Date.now()}-${image.name}`
        const uploadPath = path.join(process.cwd(), "public/uploads", fileName)
        await writeFile(uploadPath, buffer)
        imagePath = `/uploads/${fileName}`
    }
    
    const name = formData.get("name") as string
    const description = formData.get("description") as string
    const price = Number(formData.get("price"))
    const stock = Number(formData.get("stock"))
    const category = Number(formData.get("category"))
    const status = formData.get("status") as P_STATUS

    await prisma.product.create({data:{
        name,
        price,
        stock,
        description,
        image: imagePath,
        status,
        category_id: category,
    }})

    return redirect("/admin/products")

}

export const getAllProductsAction = async()=>{
    const products = await prisma.product.findMany({include: {category: true}})
    return products;
}

export const getProductByIdAction = async(id: number)=>{
    const product = await prisma.product.findUnique({where: {id}})
    return product;
}


export const updateProductActions = async (prevState: any, formData: FormData) => {
    const id = Number(formData.get("id"))
    const image = formData.get("image") as File

    let imagePath = null

    if(image){
        const MAX_SIZE = 5 * 1024 * 1024;
        if (image.size > MAX_SIZE) {
            return {
                success: false,
                error: "Image size cannot exceed 5 MB",
            };
        }
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        const fileName = `${Date.now()}-${image.name}`
        const uploadPath = path.join(process.cwd(), "public/uploads", fileName)
        await writeFile(uploadPath, buffer)
        imagePath = `/uploads/${fileName}`
    }
    
    const name = formData.get("name") as string
    const description = formData.get("description") as string
    const price = Number(formData.get("price"))
    const stock = Number(formData.get("stock"))
    const category = Number(formData.get("category"))
    const status = formData.get("status") as P_STATUS

    await prisma.product.update({ where: {id}, data:{
        name,
        price,
        stock,
        description,
        image: imagePath,
        status,
        category_id: category,
    }})

    return redirect("/admin/products")

}

export const deleteProductAction = async(formData: FormData)=>{
    const id = Number(formData.get("id"))
    if(await prisma.order_Item.findFirst({where:{product_id: id}})) return


    await prisma.product.delete({where: {id}})

    return redirect("/admin/products")
}