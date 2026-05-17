'use server'

import { cookies } from "next/headers";
import prisma from "./prisma";
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation";

export const loginAction=async(prevState: any, formData: FormData)=>{
    const email = formData.get("email") as string;
    const pasword = formData.get("password") as string;

    const user = await prisma.user.findUnique({where:{email}})
    if(!user) return {error: "Incorrect email or password", success: false}

    const isValid = await bcrypt.compare(pasword, user.password)
    if(!isValid) return {error: "Incorrect email or password", success: false}

    const cookieStore = await cookies()
    cookieStore.set("token", `${user.id}`, {
        httpOnly: true,
        maxAge: 60* 60 * 24*7,
        path: "/",
        sameSite: "lax",
        secure: false
    })

    return redirect("/admin/dashboard")
}

export const registerAction=async(prevState: any, formData: FormData)=>{
    const email = formData.get("email") as string;
    const pasword = formData.get("password") as string;

    const u = await prisma.user.findUnique({where:{email}})
    if(u) return {error: "User already Exists", success: false}

    const hash = await bcrypt.hash(pasword, 10)

    const user = await prisma.user.create({data:{email, password: hash}})

    const cookieStore = await cookies()
    cookieStore.set("token", `${user.id}`, {
        httpOnly: true,
        maxAge: 60* 60 * 24*7,
        path: "/",
        sameSite: "lax",
        secure: false
    })

    return redirect("/admin/login")
}