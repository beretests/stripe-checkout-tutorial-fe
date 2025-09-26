import { useEffect, useState, ReactNode } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Stack,
  CircularProgress,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useSnackbar } from "../contexts/SnackbarContext";

const Complete = () => {
  const [status, setStatus] = useState(null);
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [paymentIntentStatus, setPaymentIntentStatus] = useState("");
  const [icon, setIcon] = useState<ReactNode>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    const SuccessIcon = (
      <CheckCircleIcon sx={{ fontSize: 40, color: "#30B130" }} />
    );
    const ErrorMuiIcon = <ErrorIcon sx={{ fontSize: 40, color: "#DF1B41" }} />;

    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const sessionId = urlParams.get("session_id");

    if (!sessionId) {
      setLoading(false);
      setIcon(ErrorMuiIcon);
      setText("No session ID found.");
      return;
    }

    fetch(
      `${
        import.meta.env.VITE_API_BASE_URL
      }/session-status?session_id=${sessionId}`
    )
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (!data) {
          setIcon(ErrorMuiIcon);
          setText("No data returned.");
          return;
        }
        setStatus(data.status);
        setPaymentIntentId(data.payment_intent_id);
        setPaymentStatus(data.payment_status);
        setPaymentIntentStatus(data.payment_intent_status);

        if (data.status === "complete") {
          setIcon(SuccessIcon);
          setText("Payment succeeded");
          showSnackbar("Payment success", "success");
        } else {
          setIcon(ErrorMuiIcon);
          setText("Something went wrong, please try again.");
          showSnackbar("Payment failed", "error");
        }
      })
      .catch(() => {
        setLoading(false);
        setIcon(ErrorMuiIcon);
        setText("Failed to fetch payment status.");
      });
  }, []);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 480,
        mx: "auto",
        my: { xs: 4, sm: 8 },
        px: { xs: 2, sm: 0 },
      }}
    >
      <Card>
        <CardContent>
          <Stack spacing={3} alignItems="center">
            {loading ? <CircularProgress /> : icon}
            <Typography variant="h5" align="center" sx={{ fontWeight: 600 }}>
              {text}
            </Typography>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Payment Intent ID</TableCell>
                  <TableCell>{paymentIntentId}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Status</TableCell>
                  <TableCell>{status}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Payment Status</TableCell>
                  <TableCell>{paymentStatus}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Payment Intent Status</TableCell>
                  <TableCell>{paymentIntentStatus}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button
                variant="outlined"
                color="primary"
                href={`https://dashboard.stripe.com/payments/${paymentIntentId}`}
                target="_blank"
                rel="noopener noreferrer"
                disabled={!paymentIntentId}
                endIcon={<OpenInNewIcon />}
              >
                View details
              </Button>
              <Button
                variant="contained"
                color="primary"
                href="/checkout/address"
              >
                Test another
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Complete;
