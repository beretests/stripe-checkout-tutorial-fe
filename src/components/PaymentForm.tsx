import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PaymentElement, useCheckout } from "@stripe/react-stripe-js";

export default function PaymentForm() {
  const checkout = useCheckout();
  console.log("Email:", checkout.email);
  console.log("Session:", checkout.id);

  return (
    <Stack spacing={{ xs: 3, sm: 6 }} useFlexGap>
      <Typography>{checkout.total.total.amount}</Typography>
      <PaymentElement />
    </Stack>
  );
}
