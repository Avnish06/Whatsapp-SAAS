import { Route, Routes, useLocation } from "react-router-dom"
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import Header from "./pages/Header"
import Dashboard from "./pages/Dashboard";
import Campaign from "./pages/Campaign";
import Analytics from "./pages/Analytics";
import Contacts from "./pages/Contacts";
import Profile from "./pages/Profile";
import UserDetails from "./pages/UserDetails";
import { CampaignProvider } from "./Context/CampaignContext";

/* Ported Pages */
import CampaignName from "./pages/CampaignName";
import ImportContacts from "./pages/ImportContacts";
import SelectType from "./pages/SelectType";
import WriteMessage from "./pages/WriteMail";
import Editor from "./pages/Editor";
import Preview from "./pages/Preview";
import TemplateLibrary from "./Templates/TemplateLibrary";
import CreateTemplate from "./Templates/CreateTemplate";
import Pricing from "./pages/Pricing";
import Docs from "./pages/Docs";
import PaymentSuccess from "./pages/PaymentSuccess";
const brandLogo = "/Modern tech logo on blue background.png";
import Settings from "./pages/Settings";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const location = useLocation();
  const hideHeaderRoutes = ["/profile", "/settings", "/docs"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <CampaignProvider>
      <ToastContainer position="top-right" autoClose={3000} />
      {!shouldHideHeader && <Header />}
      <div className={`min-h-screen bg-background text-foreground ${shouldHideHeader ? "" : "pt-16"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/campaigns" element={<ProtectedRoute><Campaign /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
          <Route path="/contacts" element={<ProtectedRoute><Contacts /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/setup-profile" element={<ProtectedRoute><UserDetails /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* Campaign Creation Flow (Protected) */}
          <Route path="/campaign/new" element={<ProtectedRoute><CampaignName /></ProtectedRoute>} />
          <Route path="/campaign/contacts" element={<ProtectedRoute><ImportContacts /></ProtectedRoute>} />
          <Route path="/campaign/type" element={<ProtectedRoute><SelectType /></ProtectedRoute>} />
          <Route path="/campaign/write" element={<ProtectedRoute><WriteMessage /></ProtectedRoute>} />
          <Route path="/campaign/editor" element={<ProtectedRoute><Editor /></ProtectedRoute>} />
          <Route path="/campaign/preview" element={<ProtectedRoute><Preview /></ProtectedRoute>} />

          {/* Templates (Protected) */}
          <Route path="/campaign/templates" element={<ProtectedRoute><TemplateLibrary /></ProtectedRoute>} />
          <Route path="/createtemplate" element={<ProtectedRoute><CreateTemplate /></ProtectedRoute>} />

          {/* Pricing & Payment & Docs (Public/Mixed) */}
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/docs" element={<Docs />} />
        </Routes>
      </div>
    </CampaignProvider>
  )
}

export default App
