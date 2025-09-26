import { useMemo } from "react";
import { CheckoutProvider } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Checkout from "./Checkout";
import { products } from "../data/products";
import { useEmail } from "../contexts/EmailContext";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || ""
);

const CheckoutWrapper = () => {
  const { email } = useEmail();
  const promise = useMemo(async () => {
    const res = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/create-checkout-session`,
      {
        method: "POST",
        body: JSON.stringify({ items: products, email: email }),
        headers: { "Content-Type": "application/json" },
      }
    );
    const data = await res.json();
    console.log("Client secret:", data.clientSecret);
    return data.clientSecret;
  }, []);
  const appearance = {
    theme: "stripe" as const,
  };

  return (
    <CheckoutProvider
      stripe={stripePromise}
      options={{
        fetchClientSecret: () => promise,
        elementsOptions: { appearance },
      }}
    >
      <Checkout products={products} />
    </CheckoutProvider>
  );
};

export default CheckoutWrapper;
