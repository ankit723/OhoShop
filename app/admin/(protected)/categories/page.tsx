import { Button } from "@/components/ui/button";
import { deleteCategoryAction, getAllCategoriesAction } from "@/lib/category.actions";
import Link from "next/link";

export default async function Page(){
    const categories = await getAllCategoriesAction();

    return (
        <div className="w-full h-full bg-background text-foreground flex flex-col justify-start items-center p-6">
            <div className="w-full flex justify-between items-center">
                <h1 className="text-4xl font-bold">Catgeories</h1>
                <Link href={"/admin/categories/new"}><Button size={"lg"}>New</Button></Link>
            </div>

            <div className="w-1/2 flex flex-col border rounded-xl bg-card text-card-foreground mt-20">
                <div className="grid grid-cols-5 border-b p-6">
                    <p className="text-lg font-semibold">Id</p>
                    <p className="col-span-2 text-lg font-semibold">Name</p>
                    <p className="col-span-2 text-lg font-semibold text-center">Action</p>
                </div>
                {categories.map(c=>(
                    <div key={c.id} className="grid grid-cols-5 gap-4 p-6 border-b">
                        <p className="text-lg font-semibold">{c.id}</p>
                        <p className="col-span-2 text-lg font-semibold">{c.name}</p>
                        <Link href={`/admin/categories/${c.id}/edit`}><Button size={"lg"} className="w-full">Edit</Button></Link>
                        <form action={deleteCategoryAction} className="w-full">
                            <input type="hidden" name="id" value={c.id} />
                            <Button type="submit" variant={"destructive"} className="w-full">Delete</Button>
                        </form>
                    </div>
                ))}
            </div>
        </div>
    )
}