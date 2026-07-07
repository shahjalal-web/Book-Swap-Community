import { Route, Routes } from 'react-router-dom'
import { AppShell } from './layouts/AppShell'
import { ProtectedRoute } from './components/ProtectedRoute'
import { NotFoundState } from './components/NotFoundState'
import { LandingPage } from './pages/LandingPage'
import { RegisterPage } from './pages/RegisterPage'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { ProfilePage } from './pages/ProfilePage'
import { CatalogPage } from './pages/CatalogPage'
import { BookDetailPage } from './pages/BookDetailPage'
import { BookFormPage } from './pages/BookFormPage'
import { RequestsPage } from './pages/RequestsPage'
import { RequestHistoryPage } from './pages/RequestHistoryPage'
import { CommunityPage } from './pages/CommunityPage'

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="/books" element={<CatalogPage />} />
        <Route path="/books/:bookId" element={<BookDetailPage />} />
        <Route
          path="/books/new"
          element={
            <ProtectedRoute>
              <BookFormPage mode="create" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/books/:bookId/edit"
          element={
            <ProtectedRoute>
              <BookFormPage mode="edit" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/requests"
          element={
            <ProtectedRoute>
              <RequestsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/requests/history"
          element={
            <ProtectedRoute>
              <RequestHistoryPage />
            </ProtectedRoute>
          }
        />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="*" element={<NotFoundState />} />
      </Routes>
    </AppShell>
  )
}
