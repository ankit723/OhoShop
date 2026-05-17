'use client'

import { Category, Product } from "@/app/generated/prisma/client"
import { D_TYPE, P_STATUS } from "@/app/generated/prisma/enums"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { getAllCategoriesAction } from "@/lib/category.actions"
import { createProductActions, updateProductActions } from "@/lib/product.action"
import { useActionState, useEffect, useState } from "react"
import { toast } from "sonner"

export function EditForm({products}:{products: Product | null}){
    if(!products){
        toast.error("Product Not found")
        return (
            <div className="w-full h-full flex justify-center items-center">
                <p>Product not found</p>
            </div>
        )
    }
    const [state, action] = useActionState(updateProductActions, {error: "", success: false})
    const [categories, setCategories] = useState<Category[]>()

    useEffect(()=>{
        state.error && (toast.error(state.error))
    }, [state])

    useEffect(()=>{
        const getCat=async()=>{
            const cat = await getAllCategoriesAction()
            setCategories(cat)
        }
        getCat()
    }, [])

    return(
        <div className="w-full h-full bg-background text-foreground flex justify-center items-center">
            <div className="bg-card text-card-foreground w-100 flex flex-col items-center gap-6 border p-6 rounded-xl">
                <h1 className="text-2xl font-semibold">Update Product</h1>
                <form action={action} className="space-y-6">
                    <input type="hidden" name="id" value={products.id} />
                    <Input type="file" placeholder="Enter Product name" name="image"/>
                    <Input defaultValue={products.name} type="text" placeholder="Enter Product name" name="name"/>
                    <Input defaultValue={products.price} type="number" placeholder="Enter product price" name="price"/>
                    <Input defaultValue={products.stock} type="number" placeholder="Enter the number of stocks" name="stock"/>
                    <Textarea defaultValue={products.description} placeholder="Enter Product description" name="description"/>
                    <Select name="category" defaultValue={products.category_id.toString()}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select the Category of the product" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {categories?.map(c=>(
                                    <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <Select name="status" defaultValue={products.status}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select the status of the product" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value={P_STATUS.ACTIVE}>{P_STATUS.ACTIVE}</SelectItem>
                                <SelectItem value={P_STATUS.OUT_OF_STOCK}>{P_STATUS.OUT_OF_STOCK}</SelectItem>
                                <SelectItem value={P_STATUS.HIDDEN}>{P_STATUS.HIDDEN}</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <Button type="submit" size={"lg"} className="w-full">Update</Button>
                </form>
            </div>
        </div>
    )
}