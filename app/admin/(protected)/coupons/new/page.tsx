'use client'

import { D_TYPE } from "@/app/generated/prisma/enums"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createCouponAction } from "@/lib/coupon.actions"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"

export default function Page(){
    const [state, action] = useActionState(createCouponAction, {error: "", success: false})

    useEffect(()=>{
        state.error && (toast.error(state.error))
    }, [state])

    return(
        <div className="w-full h-full bg-background text-foreground flex justify-center items-center">
            <div className="bg-card text-card-foreground w-100 flex flex-col items-center gap-6 border p-6 rounded-xl">
                <h1 className="text-2xl font-semibold">Create Coupon</h1>
                <form action={action} className="space-y-6">
                    <Input type="text" placeholder="Enter Coupon Code" name="code"/>
                    <Input type="number" placeholder="Enter Min order Amount" name="min_amount"/>
                    <Select name="type">
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select the type of the coupon" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value={D_TYPE.FIXED}>{D_TYPE.FIXED}</SelectItem>
                                <SelectItem value={D_TYPE.PERCENT}>{D_TYPE.PERCENT}</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <Input type="number" placeholder="Enter value" name="value"/>
                    <Input type="number" placeholder="Enter usage limit" name="usage_limit"/>
                    <Input type="date" placeholder="Please select the expiry date" name="expires_at"/>
                    <Button type="submit" size={"lg"} className="w-full">Create</Button>
                </form>
            </div>
        </div>
    )
}