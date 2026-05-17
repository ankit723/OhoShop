import { getProductByIdAction } from "@/lib/product.action";
import { EditForm } from "./editform";

export default async function Page({params}:{params: Promise<{id: string}>}){
    const {id} = await params;
    const product = await getProductByIdAction(Number(id)) 

    return (
        <EditForm products={product}/>
    )
}   