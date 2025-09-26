import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { InfoProps } from "../types/info";
import { useEmail } from "../contexts/EmailContext";

export default function Info({ products, totalPrice }: InfoProps) {
  const { email } = useEmail();

  return (
    <React.Fragment>
      <Typography variant="h6" gutterBottom>
        Email: {email}
      </Typography>
      <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
        Total
      </Typography>
      <Typography variant="h4" gutterBottom>
        {totalPrice}
      </Typography>
      <List disablePadding>
        {products.map((product) => (
          <ListItem key={product.name} sx={{ py: 1, px: 0 }}>
            <ListItemText
              sx={{ mr: 2 }}
              primary={product.name}
              secondary={product.desc}
            />
            <Typography variant="body1" sx={{ fontWeight: "medium", mr: 4 }}>
              {product.price === 0 ? "Free" : "$" + product.price.toFixed(2)}
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "medium" }}>
              {product.quantity}
            </Typography>
          </ListItem>
        ))}
      </List>
    </React.Fragment>
  );
}
