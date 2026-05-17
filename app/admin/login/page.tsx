'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { loginAction, registerAction } from "@/lib/user.action"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"

export default function Page(){
    const [state, action] = useActionState(loginAction, {error: "", success: false})

    useEffect(()=>{
        state.error && (toast(state.error))
    }, [state])

    return(
        <div className="w-screen h-screen bg-background text-foreground flex justify-center items-center">
            <div className="bg-card text-card-foreground w-100 flex flex-col items-center gap-6 border p-6 rounded-xl">
                <h1 className="text-2xl font-semibold">Login</h1>
                <form action={action} className="space-y-6">
                    <Input type="email" placeholder="Enter your email" name="email"/>
                    <Input type="password" placeholder="Enter your password" name="password"/>
                    <Button type="submit" size={"lg"} className="w-full">Login</Button>
                </form>
            </div>
        </div>
    )
}