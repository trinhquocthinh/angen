import { lazy, Suspense } from 'react';
import { createFileRoute } from '@tanstack/react-router';

const SelfProfilePage = lazy(() =>
  import('@src/features/selfProfile/presentation/SelfProfilePage').then((module) => ({
    default: module.SelfProfilePage,
  })),
);

export const Route = createFileRoute('/me/medications')({
  validateSearch: (search: Record<string, unknown>): { tour?: 1 } => ({
    ...(search['tour'] === '1' || search['tour'] === 1 ? { tour: 1 as const } : {}),
  }),
  component: function MeMedicationsRoute() {
    return (
      <Suspense fallback={null}>
        <SelfProfilePage section="today" />
      </Suspense>
    );
  },
});
