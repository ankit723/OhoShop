import { O_STATUS } from "@/app/generated/prisma/enums";
import { Button } from "@/components/ui/button";
import {Select, SelectTrigger, SelectContent, SelectGroup, SelectItem, SelectValue} from "@/components/ui/select";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation"; 

export default async function Page({params}:{params: Promise<{id: string}>}) {
    const {id} = await params;

    const order = await prisma.order.findUnique({where:{id: Number(id)}, include: {coupon: true, orderItem: {include: {product: true}}}})

    const updateOrderAction = async(formData: FormData)=>{

        'use server'
        const id = Number(formData.get("id"))
        const status = formData.get("status") as O_STATUS

        
        const order = await prisma.order.update({where:{id}, data:{status}})
        return redirect("/admin/orders")
    }

    return(
        <div className="w-full h-full bg-background text-foreground flex justify-center items-center">
            <div className="bg-card text-card-foreground border rounded-2xl p-6 flex flex-col gap-6">
                <h1 className="text-4xl font-bold">Order Details</h1>

                <div className="">
                    <p className="font-bold">Customer Info</p>
                    <div className="flex flex-col border p-3 rounded-lg gap-6 bg-accent text-accent-foreground">
                        <div className="grid grid-cols-2 w-full gap-3">
                            <p>Name</p>
                            <p>{order?.customer}</p>

                            <p>Phone</p>
                            <p>{order?.phone}</p>

                            <p>Address</p>
                            <p>{order?.adderess}</p>
                        </div>
                    </div>
                </div>

                <div className="">
                    <p className="font-bold">Order Items</p>
                    <div className="flex flex-col border p-3 rounded-lg gap-6 bg-accent text-accent-foreground">
                        {
                            order?.orderItem.map(o=>(
                                <div key={o.id} className="grid grid-cols-2 w-full gap-3">
                                    <p>Product Name</p>
                                    <p>{o.product.name}</p>

                                    <p>Price</p>
                                    <p>{o.unit_price}</p>

                                    <p>Quantity</p>
                                    <p>{o.unit_price}</p>
                                    
                                    <p>Subtotal</p>
                                    <p>{o.subtotal}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>

                <div className="grid grid-cols-2 w-full gap-3">
                    <p className="font-bold">Coupon Code</p>
                    <p>{order?.coupon_code}</p>
                    
                    <p className="font-bold">Coupon Discount</p>
                    <p>{order?.coupon?.value}</p>
                    
                    <p className="font-bold">Total</p>
                    <p>{order?.total}</p>
                </div>

                <form action={updateOrderAction} className="w-full text-center space-y-6 ">
                    <input type="hidden" name="id" value={order?.id}/>

                    <Select name="status" defaultValue={order?.status}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select the staus of the order" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value={O_STATUS.CANCELLED}>{O_STATUS.CANCELLED}</SelectItem>
                                <SelectItem value={O_STATUS.DELIVERED}>{O_STATUS.DELIVERED}</SelectItem>
                                <SelectItem value={O_STATUS.PENDING}>{O_STATUS.PENDING}</SelectItem>
                                <SelectItem value={O_STATUS.PROCESSING}>{O_STATUS.PROCESSING}</SelectItem>
                                <SelectItem value={O_STATUS.SHIPPED}>{O_STATUS.SHIPPED}</SelectItem>

                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <Button type="submit" >Update Status</Button>
                </form>
            </div>
        </div>
    )
}