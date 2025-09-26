import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import CheckoutWrapper from "./components/CheckoutWrapper";
import { SnackbarProvider } from "./contexts/SnackbarContext";
import { EmailProvider } from "./contexts/EmailContext";
// import { useSnackbar } from "./contexts/SnackbarContext";

// function TestSnackbar() {
//   const { showSnackbar } = useSnackbar();
//   return (
//     <button onClick={() => showSnackbar("Hello!", "success")}>
//       Test Snackbar
//     </button>
//   );
// }

function App() {
  return (
    <EmailProvider>
      <SnackbarProvider>
        {/* <TestSnackbar /> */}
        <Router>
          <Routes>
            <Route path="/checkout/*" element={<CheckoutWrapper />} />
            <Route
              path="*"
              element={<Navigate to="/checkout/address" replace />}
            />
          </Routes>
        </Router>
      </SnackbarProvider>
    </EmailProvider>
  );
}

export default App;
