import { createFileRoute, Navigate } from '@tanstack/react-router';
import { useCurrentSession } from '@src/features/auth/application/useCurrentSession';
import { fetchCurrentSession } from '@src/features/auth/infrastructure/fetchCurrentSession';
import { HomePage } from '@src/features/profiles/presentation/HomePage';

export const Route = createFileRoute('/profiles/')({
  validateSearch: (search: Record<string, unknown>): { tour?: 1 } => ({
    ...(search['tour'] === '1' || search['tour'] === 1 ? { tour: 1 as const } : {}),
  }),
  component: function ProfilesIndexRoute() {
    const { tour } = Route.useSearch();
    const session = useCurrentSession(fetchCurrentSession);
    if (session.data?.role === 'member') {
      return <Navigate to="/me/medications" search={tour ? { tour } : {}} replace />;
    }
    return <HomePage />;
  },
});
