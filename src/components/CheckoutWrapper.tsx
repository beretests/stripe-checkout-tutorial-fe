import { useEffect, useMemo, useState } from "react";
import { CheckoutProvider } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Checkout from "./Checkout";
import { products } from "../data/products";
import { useEmail } from "../contexts/EmailContext";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || ""
);

const CheckoutWrapper = () => {
  const { email, setEmail } = useEmail();
  const promise = useMemo(async () => {
    const res = await fetch("http://localhost:4242/create-checkout-session", {
      method: "POST",
      body: JSON.stringify({ items: products, email: email }),
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    console.log("Client secret:", data.clientSecret);
    return data.clientSecret;
  }, []);
  // useEffect(() => {
  //   fetch("http://localhost:4242/create-checkout-session", {
  //     method: "POST",
  //     body: JSON.stringify({ items: products }),
  //     headers: { "Content-Type": "application/json" },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setClientSecret(data.clientSecret);
  //     });
  // }, []);
  const appearance = {
    theme: "stripe" as const,
  };

  return (
    <CheckoutProvider
      stripe={stripePromise}
      options={{
        fetchClientSecret: () => promise,
        //  fetchClientSecret: () => Promise.resolve(clientSecret),
        // fetchClientSecret: () => {
        //   if (clientSecret === null) {
        //     return Promise.reject(new Error("Client secret is not available"));
        //   }
        //   return Promise.resolve(clientSecret);
        // },
        elementsOptions: { appearance },
      }}
    >
      <Checkout products={products} />
    </CheckoutProvider>
  );
};

export default CheckoutWrapper;
