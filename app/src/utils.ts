//export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
export const BASE_URL = "http://localhost:3000";

export interface ImageSlide {
    src: string;
    alt: string;
}

export interface ProductCardDetails {
    productUrl: string;
    imageSrc: string;
    imageAlt: string;
    heading: string;
    currencySymbol?: string;
    localPrice: string;
    usdPrice?: string;
}

export function BuildTestproductList(): ProductCardDetails[] {
    const products: ProductCardDetails[] = [];
    const oneProduct: ProductCardDetails = {
        productUrl: "https://sourceprinting.co.za/product/complete-sublimation-vinyl-cutting-bundle/",
        imageSrc: "https://sourceprinting.co.za/wp-content/uploads/2024/10/Complete-Sublimation-Vinyl-Cutting-Bundle-300x300.png",
        imageAlt: "Complete Sublimation Vinyl Cutting Bundle",
        heading: "Complete Sublimation & Vinyl Cutting Bundle",
        currencySymbol: "R",
        localPrice: "26,000.00",
        usdPrice: "1,508.23"
    }
    for (let i = 0; i < 15; i++) {
        products.push(oneProduct);
    }

    return products;
}
