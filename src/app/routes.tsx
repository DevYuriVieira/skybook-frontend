import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RequireAuth } from '@/features/auth/RequireAuth';
import { HomePage } from '@/features/home/HomePage';
import { Container, Spinner, SurfaceCard } from '@/shared/components/Primitives';

const DestinationDiscoveryPage = lazy(() =>
  import('@/features/destinations/DestinationDiscoveryPage').then((m) => ({
    default: m.DestinationDiscoveryPage,
  }))
);
const DestinationDetailPage = lazy(() =>
  import('@/features/destinations/DestinationDetailPage').then((m) => ({
    default: m.DestinationDetailPage,
  }))
);
const FlightSearchPage = lazy(() =>
  import('@/features/flight-search/FlightSearchPage').then((m) => ({
    default: m.FlightSearchPage,
  }))
);
const AircraftExplorerPage = lazy(() =>
  import('@/features/aircraft/AircraftExplorerPage').then((m) => ({
    default: m.AircraftExplorerPage,
  }))
);
const CabinExplorerSeatPage = lazy(() =>
  import('@/features/seat-selection/CabinExplorerSeatPage').then((m) => ({
    default: m.CabinExplorerSeatPage,
  }))
);
const LoginPage = lazy(() =>
  import('@/features/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('@/features/auth/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const PassengersPage = lazy(() =>
  import('@/features/passengers/PassengersPage').then((m) => ({ default: m.PassengersPage }))
);
const CheckoutPage = lazy(() =>
  import('@/features/checkout/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const BoardingPassesPage = lazy(() =>
  import('@/features/boarding-pass/BoardingPassesPage').then((m) => ({
    default: m.BoardingPassesPage,
  }))
);
const ProfilePage = lazy(() =>
  import('@/features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const NotFoundPage = lazy(() =>
  import('@/features/not-found/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <Container style={{ padding: '4rem 1.5rem' }}>
      <SurfaceCard style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <Spinner />
      </SurfaceCard>
    </Container>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/destinations" element={<DestinationDiscoveryPage />} />
        <Route path="/destinations/:code" element={<DestinationDetailPage />} />
        <Route path="/flights" element={<FlightSearchPage />} />
        <Route path="/aircraft" element={<AircraftExplorerPage />} />
        <Route path="/flights/:flightId/seats" element={<CabinExplorerSeatPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route
          path="/flights/:flightId/passengers"
          element={
            <RequireAuth>
              <PassengersPage />
            </RequireAuth>
          }
        />
        <Route
          path="/checkout/:reservationId"
          element={
            <RequireAuth>
              <CheckoutPage />
            </RequireAuth>
          }
        />
        <Route
          path="/boarding-passes"
          element={
            <RequireAuth>
              <BoardingPassesPage />
            </RequireAuth>
          }
        />
        <Route
          path="/boarding-passes/:reservationId"
          element={
            <RequireAuth>
              <BoardingPassesPage />
            </RequireAuth>
          }
        />
        <Route
          path="/profile"
          element={
            <RequireAuth>
              <ProfilePage />
            </RequireAuth>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
