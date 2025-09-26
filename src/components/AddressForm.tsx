import * as React from "react";
// import Checkbox from "@mui/material/Checkbox";
// import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Grid from "@mui/material/Grid";
import OutlinedInput from "@mui/material/OutlinedInput";
import { styled } from "@mui/material/styles";
// import { useCheckout } from "@stripe/react-stripe-js";
import { useEmail } from "../contexts/EmailContext";

const FormGrid = styled(Grid)(() => ({
  display: "flex",
  flexDirection: "column",
}));

// const validateEmail = async (
//   email: any,
//   checkout: { updateEmail: (arg0: any) => any }
// ) => {
//   const updateResult = await checkout.updateEmail(email);
//   const isValid = updateResult.type !== "error";

//   return { isValid, message: !isValid ? updateResult.error.message : null };
// };

export default function AddressForm() {
  // const checkout = useCheckout();
  const { email, setEmail } = useEmail();

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleBlur = async () => {
    if (!email) {
      return;
    }

    // const { isValid, message } = await validateEmail(email, checkout);
    // console.log(message);
    // if (!isValid) {
    //   alert("Error");
    // }
  };

  return (
    <Grid container spacing={3}>
      <FormGrid size={{ xs: 12, md: 6 }}>
        <FormLabel htmlFor="first-name" required>
          First name
        </FormLabel>
        <OutlinedInput
          id="first-name"
          name="first-name"
          type="name"
          placeholder="John"
          autoComplete="first name"
          required
          size="small"
        />
      </FormGrid>
      <FormGrid size={{ xs: 12, md: 6 }}>
        <FormLabel htmlFor="last-name" required>
          Last name
        </FormLabel>
        <OutlinedInput
          id="last-name"
          name="last-name"
          type="last-name"
          placeholder="Snow"
          autoComplete="last name"
          required
          size="small"
        />
      </FormGrid>
      <FormGrid size={{ xs: 12 }}>
        <FormLabel htmlFor="address1" required>
          Email address
        </FormLabel>
        <OutlinedInput
          id="address1"
          name="address1"
          type="email"
          placeholder="Email"
          onChange={handleEmailChange}
          onBlur={handleBlur}
          required
          size="small"
        />
      </FormGrid>
    </Grid>
  );
}
