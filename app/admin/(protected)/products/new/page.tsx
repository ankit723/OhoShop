'use client'

import { Category } from "@/app/generated/prisma/client"
import { D_TYPE, P_STATUS } from "@/app/generated/prisma/enums"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { getAllCategoriesAction } from "@/lib/category.actions"
import { createProductActions } from "@/lib/product.action"
import { useActionState, useEffect, useState } from "react"
import { toast } from "sonner"

export default function Page(){
    const [state, action] = useActionState(createProductActions, {error: "", success: false})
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
                <h1 className="text-2xl font-semibold">Create Product</h1>
                <form action={action} className="space-y-6">
                    <Input type="file" placeholder="Enter Product name" name="image"/>
                    <Input type="text" placeholder="Enter Product name" name="name"/>
                    <Input type="number" placeholder="Enter product price" name="price"/>
                    <Input type="number" placeholder="Enter the number of stocks" name="stock"/>
                    <Textarea placeholder="Enter Product description" name="description"/>
                    <Select name="category">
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
                    <Select name="status">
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
                    <Button type="submit" size={"lg"} className="w-full">Create</Button>
                </form>
            </div>
        </div>
    )
}