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
        <div className="w-full h-full bg-background text-foreground flex justify-center items-center">
            <h1>Dashboard</h1>
        </div>
    )
}