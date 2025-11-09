"use client";

import { BuildTestproductList } from "@/app/src/utils";
import ProductCard, { productCardSize } from "./product-card-shadcn";

export default function ProductsSection() {
  const products = BuildTestproductList();
  let windowWidth = 1000;
  if (typeof window !== "undefined") {
    windowWidth = document.documentElement.clientWidth;
  }
  const cardWidth = 220;
  const cols = Math.floor(windowWidth / productCardSize.width);
  const rows = Math.ceil(products.length / cols);
  const gridClass = `grid grid-cols-${cols} grid-rows-${rows} gap-4`;
  const maxWidthClass = `max-w-[${cardWidth}px]`;

  return (
    <section id="product-grid" className="w-full min-h-screen">
      <div className={gridClass}>
        {products.map((product, index) => (
          <div
            key={index}
            className={`${maxWidthClass} mt-0 mr-0 ml-0 mb-[2.992em]`}
          >
            <ProductCard
              productUrl={product.productUrl}
              imageSrc={product.imageSrc}
              imageAlt={product.imageAlt}
              heading={product.heading}
              localPrice={product.localPrice}
              usdPrice={product.usdPrice}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
