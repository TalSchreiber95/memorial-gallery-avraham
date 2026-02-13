import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PhotosPage from "./pages/PhotosPage";
import HistoryPage from "./pages/HistoryPage";
import TehillimPage from "./pages/TehillimPage";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./styles/theme";
import RTL from "./contexts/RTL.context"; // Import your RTL context if needed


export default function App() {
  return (
    <RTL>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<PhotosPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/tehillim" element={<TehillimPage />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </RTL>
  );
}
