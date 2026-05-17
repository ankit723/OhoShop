import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AuthLayout({children}: {children: React.ReactNode}){
    const cookieStore = await cookies()
    if(cookieStore.get("token")?.value) return redirect("/admin/dashboard")

    return(
        <div className="">
            {children}
        </div>
    )
}