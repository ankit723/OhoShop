import { Button } from "@/components/ui/button";
import { deleteCouponAction, getAllCouponsAction } from "@/lib/coupon.actions";
import Link from "next/link";

export default async function Page(){
    const categories = await getAllCouponsAction();

    return (
        <div className="w-full h-full bg-background text-foreground flex flex-col justify-start items-center p-6">
            <div className="w-full flex justify-between items-center">
                <h1 className="text-4xl font-bold">Coupons</h1>
                <Link href={"/admin/coupons/new"}><Button size={"lg"}>New</Button></Link>
            </div>

            <div className="w-full flex flex-col border rounded-xl bg-card text-card-foreground mt-20">
                <div className="grid grid-cols-12 border-b p-4">
                    <p className="col-span-2 text-sm font-semibold">Code</p>
                    <p className="col-span-2 text-sm font-semibold">Type</p>
                    <p className="col-span-1 text-sm font-semibold">Value</p>
                    <p className="col-span-1 text-sm font-semibold">Min. Order Value</p>
                    <p className="col-span-1 text-sm font-semibold">Usage Limit</p>
                    <p className="col-span-1 text-sm font-semibold">Remaining Uses</p>
                    <p className="col-span-3 text-center text-sm font-semibold">Expires At</p>
                    <p className="col-span-1 text-sm font-semibold text-center">Action</p>
                </div>
                {categories.map(c=>(
                    <div key={c.code} className="grid grid-cols-12 gap-4 p-4 border-b">
                        <p className="col-span-2 text-sm font-semibold">{c.code}</p>
                        <p className="col-span-2 text-sm font-semibold">{c.type}</p>
                        <p className="col-span-1 text-sm font-semibold">{c.value}</p>
                        <p className="col-span-1 text-sm font-semibold">{c.min_order_amount}</p>
                        <p className="col-span-1 text-sm font-semibold">{c.usage_limit}</p>
                        <p className="col-span-1 text-sm font-semibold">{c.remaining_uses}</p>
                        <p className="col-span-3 text-center text-sm font-semibold">{new Date(c.expires_at).toLocaleString()}</p>
                        <form action={deleteCouponAction} className="w-full">
                            <input type="hidden" name="code" value={c.code} />
                            <Button type="submit" variant={"destructive"} className="w-full">Delete</Button>
                        </form>
                    </div>
                ))}
            </div>
        </div>
    )
}