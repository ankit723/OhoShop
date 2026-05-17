'use server'

import { redirect } from "next/navigation"
import prisma from "./prisma"
import { D_TYPE } from "@/app/generated/prisma/enums"
import { toast } from "sonner"

export const createCouponAction = async(prevState: any, fomrdata: FormData)=>{
    const code = fomrdata.get("code") as string
    const type = fomrdata.get("type") as D_TYPE
    const value = Number(fomrdata.get("value"))
    const min_amount = Number(fomrdata.get("min_amount"))
    const usage_limit = Number(fomrdata.get("usage_limit"))
    const expires_at = new Date(fomrdata.get("expires_at") as string)

    if(min_amount<0 || value<1 || code.length<6 || code.length>12 || usage_limit<1) return {
        error: "Please enter correct value of the fields",
        success: false
    }

    await prisma.coupon.create({data:{
        code,
        type,
        value,
        min_order_amount: min_amount,
        usage_limit,
        remaining_uses: usage_limit,
        expires_at
    }})

    return redirect("/admin/coupons")
}   



export const getAllCouponsAction = async()=>{
    return await prisma.coupon.findMany({})
}

export const getCouponByIdAction = async(code: string)=>{
    const coupon = await prisma.coupon.findUnique({where:{code}})
    return coupon
}


export const updateCouponAction = async(prevState: any, fomrdata: FormData)=>{
    const code = fomrdata.get("code") as string
    const type = fomrdata.get("type") as D_TYPE
    const value = Number(fomrdata.get("value"))
    const min_amount = Number(fomrdata.get("min_amount"))
    const usage_limit = Number(fomrdata.get("usage_limit"))
    const remaining_uses = Number(fomrdata.get("remaining_uses"))
    const expires_at = new Date(fomrdata.get("expires_at") as string)

    await prisma.coupon.update({where: {code}, data:{
        type,
        value,
        min_order_amount: min_amount,
        usage_limit,
        remaining_uses,
        expires_at
    }})

    return redirect("/admin/coupons")
}   


export const deleteCouponAction = async(formData: FormData)=>{
    const code = formData.get("code") as string

    if(await prisma.order.findFirst({where:{coupon_code: code}})) return

    await prisma.coupon.delete({where: {code}})

    return redirect("/admin/coupons")
}