import { getCategoryByIdAction } from "@/lib/category.actions"
import { EditForm } from "./editform"
import { toast } from "sonner"

export default async function Page({params}:{params: Promise<{id: string}>}) {
    const {id} = await params
    const category = await getCategoryByIdAction(Number(id)) 
    if(!category) return toast("Category Not Found")

    return (
        <EditForm category={category}/>
    )
}