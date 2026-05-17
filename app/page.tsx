import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function Page() {
  const products = await prisma.product.findMany({
    where: {status: "ACTIVE"},
    include: { category: true },
  });

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold">
            All Products
          </h1>
          <p className="text-muted-foreground mt-2">
            Browse all available products
          </p>
        </div>

        {/* Products */}
        <div className="flex flex-wrap gap-8 justify-center">
          {products.map((p) => (
            <div
              key={p.id}
              className="w-[25%] bg-card text-card-foreground border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-56 w-full bg-accent overflow-hidden">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    No Image
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <span className="w-fit text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full mb-3">
                  {p.category.name}
                </span>

                <h2 className="text-xl font-semibold line-clamp-2">
                  {p.name}
                </h2>

                <p className="text-2xl font-bold mt-2">
                  ₹{p.price.toLocaleString()}
                </p>

                {/* Button at bottom */}
                <div className="mt-auto pt-5">
                  <Link href={`/products/${p.id}`}>
                    <Button className="w-full rounded-xl">
                      View Product
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold">
              No Products Found
            </h2>
            <p className="text-muted-foreground mt-2">
              Add products to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}