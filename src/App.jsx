import { Navigate, Route, Routes, BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import { Toaster } from 'react-hot-toast'
import { HelmetProvider } from 'react-helmet-async'
import AppShell from './layouts/AppShell'

import LandingPage from './pages/LandingPage'

const LoginPage = (await import('./pages/LoginPage')).default
const SignupPage = (await import('./pages/SignupPage')).default
const DashboardPage = (await import('./pages/DashboardPage')).default
const AdminPage = (await import('./pages/AdminPage')).default
const BlogPage = (await import('./pages/BlogPage')).default
const ContactPage = (await import('./pages/ContactPage')).default
const AssistantPage = (await import('./pages/AssistantPage')).default

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Suspense fallback={<div className="ns-fallback" />}> 
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  )
}

export default App

