import { Navigate, Route, Routes, useLocation } from "react-router"
import { lazy, Suspense, useEffect, useLayoutEffect } from "react"
import SelectDetailsPage from "@/features/trees/SelectDetailsPage"
import PrivacyPolicyPage from "@/features/info/PrivacyPolicyPage"
import RefundPolicyPage from "@/features/info/RefundPolicyPage"
import SelectAreaPage from "@/features/trees/SelectAreaPage"
import ForgotPassword from "@/features/auth/ForgotPassword"
import TreesProducts from "@/features/trees/TreesProducts"
import VolunteerPage from "@/features/info/VolunteerPage"
import ThankYouPage from "@/features/trees/ThankyouPage"
import TrackOrderPage from "@/features/trees/TrackOrderPage"
import { useAuthSession } from "./hooks/useAuthSession"
import PaymentPage from "@/features/trees/PaymentPage"
import Dashboard from "@/features/dashboard/Dashboard"
import LandingPage from "@/features/home/LandingPage"
import Technology from "@/features/info/Technology"
import Solutions from "@/features/info/Solutions"
import TermsPage from "@/features/info/TermsPage"
import CartPage from "@/features/trees/CartPage"
import { supabase } from "@/lib/supabaseClient"
import Engage from "@/features/info/Engage"
import SignUp from "@/features/auth/Signup"
import About from "@/features/info/About"
import Login from "@/features/auth/Login"
import { toast } from "react-toastify"

const AdminRoutes = lazy(() => import("./features/admin/routes.jsx"))

const App = () => {

  useAuthSession()
  const location = useLocation()

  useLayoutEffect(() => {
    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = "auto"
    if (
      location.pathname !== "/about/our-mission" &&
      location.pathname !== "/engage/start-campaign" &&
      location.pathname !== "/engage/testimonials"
    ) {
      window.scrollTo(0, 0)
    }
    root.style.scrollBehavior = previousScrollBehavior
  }, [location.pathname])
  
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") {
        toast.success("Signed in successfully.")
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  return (

    <>
      <Routes>
        <Route index path="/" element={<LandingPage/>} />

        <Route path="/volunteer" element={<VolunteerPage/>} />
        
        <Route path="/about" element={<Navigate replace to="/about/our-mission" />} />
        <Route path="/about/:slug" element={<About/>} />
        <Route path="/engage" element={<Navigate replace to="/engage/contact-us" />} />
        <Route path="/engage/:slug" element={<Engage />} />
        <Route path="/solutions" element={<Navigate replace to="/solutions/our-pillars" />} />
        <Route path="/solutions/:slug" element={<Solutions/>} />
        <Route path="/technology" element={<Navigate replace to="/technology/our-technology" />} />
        <Route path="/technology/:slug" element={<Technology/>} />

        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />

        <Route path="/auth/login/:id" element={<Login/>} />
        <Route path="/auth/signup/:id" element={<SignUp/>} />
        <Route path="/auth/forgot-password/:id" element={<ForgotPassword/>} />

        <Route path="/dashboard/:id" element={<Dashboard/>} />
        <Route path="/donate-tree/:id" element={<TreesProducts/>} />
        <Route path="/add-to-cart/:id" element={<CartPage/>} />
        <Route path="/select-area/:id" element={<SelectAreaPage/>} />
        <Route path="/select-details/:id" element={<SelectDetailsPage/>} />
        <Route path="/process-payment/:id" element={<PaymentPage/>} />
        <Route path="/thankyou/:id" element={<ThankYouPage/>} />
        <Route path="/track-order/:id?" element={<TrackOrderPage/>} />

        <Route path="/admin/*" element={<Suspense fallback={null}><AdminRoutes/></Suspense>} />
      </Routes>
    </>
  )
}

export default App