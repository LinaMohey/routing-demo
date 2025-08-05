"use client";
import { usePathname } from "next/navigation";
export default function NotFound() {
  const pathname = usePathname();
  const productId = pathname.split("/")[2];
  const reviewId = pathname.split("/")[4];
  return (
    <div>
      <h1> {pathname}</h1>
      <h2>
        Review {reviewId} for product {productId} not found{" "}
      </h2>
      <p> Could not find requested resoruces </p>
    </div>
  );
}
