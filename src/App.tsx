import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import ScrollToTop from './components/layout/ScrollToTop'
import CanonicalPathRepair from './components/layout/CanonicalPathRepair'
import TripsPage from './pages/public/TripsPage'
import TripDetailPage from './pages/public/TripDetailPage'
import TripPrepPage from './pages/public/TripPrepPage'
import CalendarPage from './pages/public/CalendarPage'
import GalleryPage from './pages/public/GalleryPage'
import PricingPage from './pages/public/PricingPage'
import AboutPage from './pages/public/AboutPage'
import HomePage from './pages/public/HomePage'
import ExperiencePage from './pages/public/ExperiencePage'
import WaiverPage from './pages/public/WaiverPage'
import CustomerWaiverPage from './pages/public/CustomerWaiverPage'
import TripCheckinPage from './pages/public/TripCheckinPage'
import CustomerExtensionQuotePage from './pages/public/CustomerExtensionQuotePage'
import BookingPage from './pages/public/BookingPage'
import WaitlistPage from './pages/public/WaitlistPage'
import FavoritesPage from './pages/public/FavoritesPage'
import MyTripPage from './pages/public/MyTripPage'
import AccountPage from './pages/public/AccountPage'
import LineGuidePage from './pages/public/LineGuidePage'
import LearnLayout from './components/learn/LearnLayout'
import LearnHomePage from './pages/learn/LearnHomePage'
import LearnGuidesPage from './pages/learn/LearnGuidesPage'
import LearnGuidePage from './pages/learn/LearnGuidePage'
import LearnPlacesPage from './pages/learn/LearnPlacesPage'
import LearnPlacePage from './pages/learn/LearnPlacePage'
import LearnPlanPage from './pages/learn/LearnPlanPage'
import LearnPreviewPage from './pages/learn/LearnPreviewPage'
import LearnSpotAlias from './pages/learn/LearnSpotAlias'
import PhotoGuideHubPage from './pages/public/PhotoGuideHubPage'
import PosingGuidePage from './pages/public/PosingGuidePage'
import CameraGuidePage from './pages/public/CameraGuidePage'
import MobileGuidePage from './pages/public/MobileGuidePage'
import {
  CancellationPage,
  HelpSupportPage,
  NotFoundPage,
  NotificationsPage,
  PaymentMethodsPage,
  PrivacyPage,
  TermsPage,
  WriteReviewPage,
} from './pages/public/LegalSupportPages'
import PinGatePage from './pages/app/PinGatePage'
import StaffDashboard from './pages/app/StaffDashboard'
import CashierPOS from './pages/app/CashierPOS'
import StaffWaiverAssistPage from './pages/app/StaffWaiverAssistPage'
import OwnerDashboard from './pages/app/OwnerDashboard'
import TripManagerPage from './pages/app/TripManagerPage'
import TaxSummaryPage from './pages/app/TaxSummaryPage'
import ExpenseEntryPage from './pages/app/ExpenseEntryPage'
import ReceiptPage from './pages/app/ReceiptPage'
import StaffPaymentsPage from './pages/app/StaffPaymentsPage'
import InstallmentIncomePage from './pages/app/InstallmentIncomePage'
import OutboundQueuePage from './pages/app/OutboundQueuePage'
import PhotosDeliveryPage from './pages/app/PhotosDeliveryPage'
import RecentLoginsPage from './pages/app/RecentLoginsPage'
import StaffPinAdminPage from './pages/app/StaffPinAdminPage'
import SystemCheckPage from './pages/app/SystemCheckPage'
const PhotoSpotsAdminPage = lazy(() => import('./pages/app/PhotoSpotsAdminPage'))
import ConfirmationSummaryPage from './pages/public/ConfirmationSummaryPage'
import ContentReview from './pages/admin/ContentReview'
import RequireStaffRole from './components/app/RequireStaffRole'

export function AppRoutes() {
  return (
    <Suspense fallback={null}>
      <CanonicalPathRepair />
      <ScrollToTop />
      <Routes>
        <Route path="learn" element={<LearnLayout />}>
          <Route index element={<LearnHomePage />} />
          <Route path="guides" element={<LearnGuidesPage />} />
          <Route path="guides/:slug" element={<LearnGuidePage />} />
          <Route path="places" element={<LearnPlacesPage />} />
          <Route path="places/:slug" element={<LearnPlacePage />} />
          <Route path="plan" element={<LearnPlanPage />} />
          <Route path="preview" element={<LearnPreviewPage />} />
        </Route>
        <Route path="discover" element={<Navigate to="/learn/places" replace />} />
        <Route path="discover/spot/:id" element={<LearnSpotAlias />} />
        <Route path="spots" element={<Navigate to="/learn/places" replace />} />
        <Route path="spots/:slug" element={<LearnSpotAlias />} />
        <Route path="photo-spots" element={<Navigate to="/learn/places" replace />} />
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="trips" element={<TripsPage />} />
          <Route path="trips/:tripCode" element={<TripDetailPage />} />
          <Route path="trips/:tripCode/prep" element={<TripPrepPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="pricing/*" element={<Navigate to="/pricing" replace />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="waiver/:token" element={<CustomerWaiverPage />} />
          <Route path="checkin/:tripCode" element={<TripCheckinPage />} />
          <Route path="waiver" element={<WaiverPage />} />
          <Route path="quote/:token" element={<CustomerExtensionQuotePage />} />
          <Route path="booking" element={<BookingPage />} />
          <Route path="booking/confirmation" element={<ConfirmationSummaryPage />} />
          <Route path="waitlist" element={<WaitlistPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="my-trip" element={<MyTripPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="line-guide" element={<LineGuidePage />} />
          <Route path="photo-guide" element={<PhotoGuideHubPage />} />
          <Route path="photo-guide/posing" element={<PosingGuidePage />} />
          <Route path="photo-guide/camera" element={<CameraGuidePage />} />
          <Route path="photo-guide/mobile" element={<MobileGuidePage />} />
          <Route path="photo-guide/nz-visa" element={<Navigate to="/learn/guides/nz-entry" replace />} />
          <Route path="photo-guide/nzeta" element={<Navigate to="/learn/guides/nz-entry" replace />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="cancellation" element={<CancellationPage />} />
          <Route path="payment-methods" element={<PaymentMethodsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="help" element={<HelpSupportPage />} />
          <Route path="review" element={<WriteReviewPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="app" element={<PinGatePage />} />
        <Route
          path="app/staff"
          element={
            <RequireStaffRole allow={['MANAGER', 'GUIDE', 'OWNER']}>
              <StaffDashboard />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/cashier"
          element={
            <RequireStaffRole allow={['CASHIER', 'OWNER', 'MANAGER']}>
              <CashierPOS />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/waiver-assist"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER', 'GUIDE', 'CASHIER']}>
              <StaffWaiverAssistPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/owner"
          element={
            <RequireStaffRole allow={['OWNER']}>
              <OwnerDashboard />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/trips"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER']}>
              <TripManagerPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/spots"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER']}>
              <PhotoSpotsAdminPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/photo-spots"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER']}>
              <PhotoSpotsAdminPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/tax-summary"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER']}>
              <TaxSummaryPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/expenses/new"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER']}>
              <ExpenseEntryPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/receipt/:bookingRef"
          element={
            <RequireStaffRole allow={['CASHIER', 'OWNER', 'MANAGER']}>
              <ReceiptPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/receipt"
          element={
            <RequireStaffRole allow={['CASHIER', 'OWNER', 'MANAGER']}>
              <ReceiptPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/payments"
          element={
            <RequireStaffRole allow={['CASHIER', 'OWNER', 'MANAGER']}>
              <StaffPaymentsPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/income"
          element={
            <RequireStaffRole allow={['OWNER']}>
              <InstallmentIncomePage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/outbound"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER', 'GUIDE', 'CASHIER']}>
              <OutboundQueuePage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/photos"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER', 'GUIDE']}>
              <PhotosDeliveryPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/logins"
          element={
            <RequireStaffRole allow={['OWNER']}>
              <RecentLoginsPage />
            </RequireStaffRole>
          }
        />
        <Route
          path="app/staff-pins"
          element={
            <RequireStaffRole allow={['OWNER']}>
              <StaffPinAdminPage />
            </RequireStaffRole>
          }
        />

        <Route
          path="app/content-review"
          element={
            <RequireStaffRole allow={['OWNER']}>
              <ContentReview />
            </RequireStaffRole>
          }
        />
        <Route
          path="admin/content-review"
          element={
            <RequireStaffRole allow={['OWNER']}>
              <ContentReview />
            </RequireStaffRole>
          }
        />

        <Route
          path="app/system-check"
          element={
            <RequireStaffRole allow={['OWNER', 'MANAGER', 'GUIDE', 'CASHIER']}>
              <SystemCheckPage />
            </RequireStaffRole>
          }
        />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
