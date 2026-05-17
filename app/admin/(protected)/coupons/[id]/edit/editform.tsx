'use client'

import { Category } from "@/app/generated/prisma/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { updateCategoryAction } from "@/lib/category.actions"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"

export function EditForm({category}:{category: Category}){
    const [state, action] = useActionState(updateCategoryAction, {error: "", success: false})

    useEffect(()=>{
        state.error && (toast(state.error))
    }, [state])

    return(
        <div className="w-full h-full bg-background text-foreground flex justify-center items-center">
            <div className="bg-card text-card-foreground w-100 flex flex-col items-center gap-6 border p-6 rounded-xl">
                <h1 className="text-2xl font-semibold">Update Category</h1>
                <form action={action} className="space-y-6">
                    <input type="hidden" name="id" value={category.id} />
                    <Input type="text" placeholder="Enter Category Name" name="name" defaultValue={category.name}/>
                    <Button type="submit" size={"lg"} className="w-full">Update</Button>
                </form>
            </div>
        </div>
    )
}