import { LogOut } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminLayout({children}: {children: React.ReactNode}){
    const cookieStore = await cookies()
    if(!cookieStore.get("token")?.value) return redirect("/admin/login")
    

    return(
        <main className="flex w-screen h-screen bg-background text-foreground">
            <div className="h-hull w-60 flex flex-col justify-between bg-card border-r">
                <div className="">
                    <div className="border-b p-4 text-center">
                        <Link href={"/"} className="text-4xl font-bold">Oho Shop</Link>
                    </div>
                    <div className="flex flex-col items-left gap-6">
                        <Link href={"/admin/dashboard"} className="p-6 hover:bg-secondary hover:text-secondary-foreground ">Dashboard</Link>
                        <Link href={"/admin/categories"} className="p-6 hover:bg-secondary hover:text-secondary-foreground ">Category</Link>
                        <Link href={"/admin/products"} className="p-6 hover:bg-secondary hover:text-secondary-foreground ">Products</Link>
                        <Link href={"/admin/coupons"} className="p-6 hover:bg-secondary hover:text-secondary-foreground ">Coupons</Link>
                        <Link href={"/admin/orders"} className="p-6 hover:bg-secondary hover:text-secondary-foreground">Orders</Link>
                    </div>
                </div>

                <div className="border-t p-4 flex items-center justify-between">
                    <p className="text-2xl font-bold">Admin</p>
                    <Link href={"/api/logout"} prefetch={false}><LogOut className="text-red-500"/></Link>
                </div>
            </div>
            <div className="flex-1 w-">
                {children}
            </div>
        </main>
    )
}