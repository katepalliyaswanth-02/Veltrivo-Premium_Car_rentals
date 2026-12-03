
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

// Global Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Concierge from "./components/Concierge";
import FAQ from "./components/FAQ";

// Main Pages
import Home from "./pages/Home";
import Fleet from "./pages/Fleet";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Vehicle Pages
import CarDetails from "./pages/CarDetails";
import Wishlist from "./pages/Wishlist";
import Compare from "./pages/Compare";

// Booking Pages
import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";
import MyBookings from "./pages/MyBookings";

// Unique Features
import SmartMatch from "./pages/SmartMatch";

function HomePage() {
  return (
    <>
      <Home />
      <FAQ />
    </>
  );
}

function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">

      <p className="text-gold text-xs tracking-[0.3em]">
        VELTRIVO PREMIUM MOBILITY
      </p>

      <h1 className="text-gold text-8xl font-bold mt-5">
        404
      </h1>

      <h2 className="font-display text-4xl mt-5">
        Page Not Found
      </h2>

      <p className="text-gray-400 max-w-md mt-5">
        Let us get your journey back on track.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mt-8">

        <Link
          to="/"
          className="bg-gold text-black font-bold px-7 py-4"
        >
          Return Home
        </Link>

        <Link
          to="/fleet"
          className="border border-gold text-gold px-7 py-4"
        >
          Explore Fleet
        </Link>

      </div>

    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,

          style: {
            background: "#1C2026",
            color: "#F5F3EF",
            border: "1px solid #C9A86A",
            borderRadius: "6px",
            padding: "14px"
          },

          success: {
            iconTheme: {
              primary: "#C9A86A",
              secondary: "#0B0D10"
            }
          }
        }}
      />

      <div className="min-h-screen flex flex-col bg-obsidian text-ivory">

        <Navbar />

        <div className="flex-1">

          <Routes>

            <Route
              path="/"
              element={<HomePage />}
            />

            <Route
              path="/fleet"
              element={<Fleet />}
            />

            <Route
              path="/services"
              element={<Services />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="/smart-match"
              element={<SmartMatch />}
            />

            <Route
              path="/car/:id"
              element={<CarDetails />}
            />

            <Route
              path="/wishlist"
              element={<Wishlist />}
            />

            <Route
              path="/compare"
              element={<Compare />}
            />

            <Route
              path="/booking/:id"
              element={<Booking />}
            />

            <Route
              path="/booking-success/:id"
              element={<BookingSuccess />}
            />

            <Route
              path="/my-bookings"
              element={<MyBookings />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>

        </div>

        <Footer />

        <Concierge />

      </div>

    </BrowserRouter>
  );
}
