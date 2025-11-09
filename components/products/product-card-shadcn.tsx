/* eslint-disable @next/next/no-img-element */
import { ProductCardDetails } from "@/app/src/utils";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export const productCardSize = {
  width: 360,
  height: 600,
};

export default function ProductCard({
  productUrl,
  imageSrc,
  imageAlt,
  heading,
  currencySymbol,
  localPrice,
  usdPrice,
}: ProductCardDetails) {
  const symbol = currencySymbol ?? "R";
  const usd = usdPrice ?? "Not Available";
  return (
    <Card key={1} className={`max-w-[${productCardSize.width}px]`}>
      <CardContent>
        <a href={productUrl} className="no-underline">
          <figure>
            <img
              decoding="async"
              width="300"
              height="300"
              src={imageSrc}
              alt={imageAlt}
              sizes="(max-width: 300px) 100vw, 300px"
            />
          </figure>
          <h2>{heading}</h2>
          <span className="block clear-both min-h-4 w-full text-[#777] font-semibold mb-[0.5em]">
            <span className="inline-block mb-1.5 pr-0.5 font-light text-sm text-black">
              <bdi>
                <span>{symbol}</span> {localPrice}
              </bdi>
            </span>
            <div className="relative inline ml-[3px]">
              <span className="inline-block w-[15px] h-[15px] bg-[url(/icons/info_icon.png)]" />
              <ul className="hidden absolute m-[0 0 1em] list-none clear-both w-auto! min-w-[120px] max-w-[400px] text-white! bg-black! h-auto min-h-[19px] text-sm! leading-normal align-middle text-left rounded-md p-1.5!">
                <li className="block list-none pb-1 whitespace-nowrap m-0!">
                  <span>USD</span>{" "}
                  <span className="font-bold whitespace-nowrap">{usd}</span>
                </li>
              </ul>
            </div>
          </span>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </a>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card>
  );
}
