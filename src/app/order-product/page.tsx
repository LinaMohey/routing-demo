"use client";

import { useRouter } from "next/navigation";

export default function OrderProduct() {
  const router = useRouter();

  const handleClick = () => {
    console.log("placing your order");
    router.replace("/"); //replace in hostory stack instead of making new history
  };
  return (
    <>
      <h1> Order Product</h1>
      <button onClick={handleClick}> Place order</button>
    </>
  );
}
