import { Button } from "@/components/ui/button";
import { deleteCouponAction, getAllCouponsAction } from "@/lib/coupon.actions";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Page(){
    const orders = await prisma.order.findMany({});
    console.log(orders)

    return (
        <div className="w-full h-full bg-background text-foreground flex flex-col justify-start items-center p-6">
            <div className="w-full flex justify-between items-center">
                <h1 className="text-4xl font-bold">Orders</h1>
            </div>

            <div className="w-full flex flex-col border rounded-xl bg-card text-card-foreground mt-20">
                <div className="grid grid-cols-13 border-b p-4">
                    <p className="col-span-1 text-sm font-semibold">Order#</p>
                    <p className="col-span-2 text-sm font-semibold">Customer</p>
                    <p className="col-span-2 text-sm font-semibold">phone</p>
                    <p className="col-span-2 text-sm font-semibold">Address</p>
                    <p className="col-span-1 text-sm font-semibold">Total</p>
                    <p className="col-span-1 text-sm font-semibold">Status</p>
                    <p className="col-span-3 text-center text-sm font-semibold">Date</p>
                    <p className="col-span-1 text-sm font-semibold text-center">Action</p>
                </div>
                {orders.map(o=>(
                    <div key={o.id} className="grid grid-cols-13 gap-4 p-4 border-b">
                        <p className="col-span-1 text-sm font-semibold">{o.id}</p>
                        <p className="col-span-2 text-sm font-semibold">{o.customer}</p>
                        <p className="col-span-2 text-sm font-semibold">{o.phone}</p>
                        <p className="col-span-2 text-sm font-semibold">{o.adderess}</p>
                        <p className="col-span-1 text-sm font-semibold">{o.total}</p>
                        <p className="col-span-1 text-sm font-semibold">{o.status}</p>
                        <p className="col-span-3 text-center text-sm font-semibold">{new Date(o.created_at).toLocaleString()}</p>
                        <Link href={`/admin/orders/${o.id}`} className="text-center"><Button>View Details</Button></Link>
                    </div>
                ))}
            </div>
        </div>
    )
}