import { useEffect, lazy, Suspense } from "react";

import {
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import StickyContactBar from "./components/StickyContactBar";
import RemoveTrailingSlash from "./components/RemoveTrailingSlash";
import SiteBreadcrumb from "./components/SiteBreadcrumb";
import SantaOfferPopup from "./components/SantaOfferPopup";

import { CartProvider } from "./context/CartContext";
import { getRedirectSlug } from "./lib/redirects";

import Home from "./pages/Home";

import "./site.css";

// Lazy-loaded pages
const Courses = lazy(() => import("./pages/Courses"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const Faculty = lazy(() => import("./pages/Faculty"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const NotFound = lazy(() => import("./pages/NotFound"));
const About = lazy(() => import("./pages/About"));
const Accreditation = lazy(() => import("./pages/Accreditation"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const AppPage = lazy(() => import("./pages/AppPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const RefundPage = lazy(() => import("./pages/RefundPage"));
const Sitemap = lazy(() => import("./pages/Sitemap"));
const HRFormPage = lazy(() => import("./pages/HRFormPage"));
const Support = lazy(() => import("./pages/Support"));
const Cart = lazy(() => import("./pages/Cart"));
const Hospitals = lazy(() => import("./pages/Hospitals"));
const Ad = lazy(() => import("./pages/ad"));

// Chatbot configuration
const CHATBOT_SRC =
  "https://app.getgabs.com/ai_answerbot/chatbot_widget.js";

const CHATBOT_AGENT_ID =
  "e1acaff4-acee-4521-8bc7-372e52105ece";

// Pages without common website layout
const STANDALONE_PATHS = ["/hr-form", "/ad"];

function RouteLoading() {
  return (
    <div
      className="route-loading"
      role="status"
      aria-label="Loading page"
    >
      <span className="sr-only">Loading page...</span>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const pathname = location.pathname;

  const isStandalone = STANDALONE_PATHS.includes(pathname);

  const isCoursesPath =
    pathname === "/courses" ||
    pathname.startsWith("/courses/");

  const routeKey = isCoursesPath ? "/courses" : pathname;

  // Load chatbot only after user interaction.
  useEffect(() => {
    if (isStandalone) return undefined;

    let timeoutId = null;
    let loaded = false;

    const events = [
      "pointerdown",
      "touchstart",
      "keydown",
      "scroll",
    ];

    function cleanup() {
      events.forEach((event) => {
        window.removeEventListener(event, loadChatbot);
      });
    }

    function loadChatbot() {
      if (loaded) return;

      loaded = true;
      cleanup();

      timeoutId = window.setTimeout(() => {
        // Prevent duplicate chatbot scripts.
        if (
          document.querySelector(
            `script[data-mga-chatbot="${CHATBOT_AGENT_ID}"]`
          )
        ) {
          return;
        }

        const script = document.createElement("script");

        script.src = CHATBOT_SRC;
        script.async = true;

        script.setAttribute(
          "data-agent-id",
          CHATBOT_AGENT_ID
        );

        script.setAttribute(
          "data-mga-chatbot",
          CHATBOT_AGENT_ID
        );

        document.body.appendChild(script);
      }, 1000);
    }

    events.forEach((event) => {
      window.addEventListener(event, loadChatbot, {
        once: true,
        passive: true,
      });
    });

    return () => {
      cleanup();

      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [isStandalone]);

  // Sticky contact bar body class.
  useEffect(() => {
    document.body.classList.toggle(
      "has-sticky-bar",
      !isStandalone
    );

    return () => {
      document.body.classList.remove("has-sticky-bar");
    };
  }, [isStandalone]);

  // Handle old URL redirects.
  const redirectTo = getRedirectSlug(pathname);

  if (redirectTo !== null) {
    return (
      <Navigate
        to={`/${redirectTo}`}
        replace
      />
    );
  }

  return (
    <CartProvider>
      <div className={isStandalone ? "hr-site" : "site"}>
        <RemoveTrailingSlash />

        <ScrollToTop />

        {!isStandalone && <Navbar />}

        <main
          className={isStandalone ? "" : "page-enter"}
          key={routeKey}
        >
          {!isStandalone && <SiteBreadcrumb />}

          <Suspense fallback={<RouteLoading />}>
            <Routes>
              {/* Homepage */}
              <Route
                path="/"
                element={<Home />}
              />

              {/* Courses */}
              <Route
                path="/courses"
                element={<Courses />}
              />

              <Route
                path="/courses/:type"
                element={<Courses />}
              />

              {/* Main pages */}
              <Route
                path="/about"
                element={<About />}
              />

              <Route
                path="/faculty"
                element={<Faculty />}
              />

              <Route
                path="/accreditation"
                element={<Accreditation />}
              />

              <Route
                path="/hospitals"
                element={<Hospitals />}
              />

              {/* Blog */}
              <Route
                path="/blog"
                element={<Blog />}
              />

              <Route
                path="/blog/:slug"
                element={<BlogDetail />}
              />

              {/* Authentication */}
              <Route
                path="/login"
                element={<Login />}
              />

              <Route
                path="/signup"
                element={<Signup />}
              />

              {/* Information pages */}
              <Route
                path="/privacy-policy"
                element={<PrivacyPolicy />}
              />

              <Route
                path="/app"
                element={<AppPage />}
              />

              <Route
                path="/terms"
                element={<TermsPage />}
              />

              {/* Refund policy (canonical + alias) */}
              <Route
                path="/refund"
                element={<RefundPage />}
              />

              <Route
                path="/refund-policy"
                element={<RefundPage />}
              />

              <Route
                path="/sitemap"
                element={<Sitemap />}
              />

              <Route
                path="/support"
                element={<Support />}
              />

              {/* Cart */}
              <Route
                path="/cart"
                element={<Cart />}
              />

              {/* Standalone pages */}
              <Route
                path="/hr-form"
                element={<HRFormPage />}
              />

              <Route
                path="/ad"
                element={<Ad />}
              />

              {/* Dynamic course detail */}
              <Route
                path="/:slug"
                element={<CourseDetail />}
              />

              {/* Unknown routes */}
              <Route
                path="*"
                element={<NotFound />}
              />
            </Routes>
          </Suspense>
        </main>

        {!isStandalone && <Footer />}

        {!isStandalone && <StickyContactBar />}

        {!isStandalone && (
          <SantaOfferPopup
            onClaim={() => navigate("/support")}
          />
        )}
      </div>
    </CartProvider>
  );
}