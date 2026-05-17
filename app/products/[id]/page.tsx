import prisma from "@/lib/prisma";

export default async function Page({params}:{params: Promise<{id: string}>}){
    const {id} = await params;

    const product = await prisma.product.findUnique({where: {id: Number(id), OR:[{status: "ACTIVE"}, {status: "OUT_OF_STOCK"}]}})
    if(!product) return (
        <div className="w-screen h-screen bg-background text-foreground flex justify-center items-center">
            404 Error
            Product Nor Found
        </div>
    )

    return (
        <div className="w-screen h-screen bg-background text-foreground flex justify-center items-center">
            <div className=""></div>
        </div>
    )
}