import { Button } from "@/components/ui/button";
import { deleteProductAction, getAllProductsAction } from "@/lib/product.action";
import Image from "next/image";
import Link from "next/link";

export default async function Page(){
    const products = await getAllProductsAction();

    return (
        <div className="w-full h-full bg-background text-foreground flex flex-col justify-start items-center p-6">
            <div className="w-full flex justify-between items-center">
                <h1 className="text-4xl font-bold">Products</h1>
                <Link href={"/admin/products/new"}><Button size={"lg"}>New</Button></Link>
            </div>

            <div className="w-full flex flex-col border rounded-xl bg-card text-card-foreground mt-20">
                <div className="grid grid-cols-14 border-b p-4">
                    <p className="col-span-1 text-sm font-semibold">Id</p>
                    <p className="col-span-1 text-sm font-semibold">Image</p>
                    <p className="col-span-2 text-sm font-semibold">Name</p>
                    <p className="col-span-1 text-sm font-semibold">Price</p>
                    <p className="col-span-1 text-sm font-semibold">Stock</p>
                    <p className="col-span-3 text-sm font-semibold">Description</p>
                    <p className="col-span-2 text-sm font-semibold">Status</p>
                    <p className="col-span-1 text-sm font-semibold">Category</p>
                    <p className="col-span-2 text-sm font-semibold text-center">Action</p>
                </div>
                {products.map(p=>(
                    <div key={p.id} className="grid grid-cols-14 gap-4 p-4 border-b">
                        <p className="col-span-1 text-sm font-semibold">{p.id}</p>
                        {p.image?(
                            <Image src={p.image||""} alt="product image" width={50} height={50} className=""/>
                        ):(
                            <div className="w-10 h-10 bg-secondary text-xs text-secondary-foreground text-center">No Image</div>
                        )}
                        <p className="col-span-2 text-sm font-semibold">{p.name}</p>
                        <p className="col-span-1 text-sm font-semibold">{p.price}</p>
                        <p className="col-span-1 text-sm font-semibold">{p.stock}</p>
                        <p className="col-span-3 text-sm font-semibold">{p.description}</p>
                        <p className="col-span-2 text-sm font-semibold">{p.status}</p>
                        <p className="col-span-1 text-sm font-semibold">{p.category.name}</p>
                        <Link href={`/admin/products/${p.id}/edit`}><Button className="w-full">Edit</Button></Link>
                        <form action={deleteProductAction} className="w-full">
                            <input type="hidden" name="id" value={p.id} />
                            <Button type="submit" variant={"destructive"} className="w-full">Delete</Button>
                        </form>
                    </div>
                ))}
            </div>
        </div>
    )
}