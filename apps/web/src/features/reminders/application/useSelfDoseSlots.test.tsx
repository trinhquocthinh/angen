import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type { ProfileSession } from '@src/features/profiles/application/ports';
import { profileScopeKey } from '@src/features/profiles/application/profileScopeKey';
import type { SelfDoseSlotRepository } from './ports';
import { useSelfDoseSlots } from './useSelfDoseSlots';

const session: ProfileSession = {
  account: { id: 'acc-1', displayName: 'Minh Châu', isSystemAdmin: false, healthProfileId: 'prof-1' },
  family: { id: 'fam-1', name: 'Nhà An', isOwner: false },
  role: 'member',
  csrfToken: 'csrf-1',
  authMethod: 'local',
  hasLocalCredential: true,
  onboardingCompletedAt: '2026-11-01T00:00:00.000Z',
  emailStatus: { email: null, emailVerified: false, pendingEmail: null },
  features: { redactionSuggestions: false, localEnrollmentEnabled: false },
};

describe('BR-047 — useSelfDoseSlots', () => {
  it('đặt queryKey dưới profileScopeKey để rút đồng thuận trên /account tự làm mới khung giờ nhắc', async () => {
    const client = new QueryClient();
    const repo: SelfDoseSlotRepository = {
      get: vi.fn(async () => []),
      save: vi.fn(async () => [{ slot: 'morning' as const, time: '07:30' }]),
    };
    let hook: ReturnType<typeof useSelfDoseSlots> | undefined;
    function Probe() {
      hook = useSelfDoseSlots(repo, session);
      return null;
    }
    renderToStaticMarkup(
      <QueryClientProvider client={client}>
        <Probe />
      </QueryClientProvider>,
    );
    await hook!.save.mutateAsync({ morning: '07:30' });
    const slotKey = [...profileScopeKey(session), 'self-dose-slots', 'prof-1'] as const;
    expect(client.getQueryData(slotKey)).toEqual([{ slot: 'morning', time: '07:30' }]);
    await client.invalidateQueries({ queryKey: profileScopeKey(session) });
    expect(client.getQueryState(slotKey)?.isInvalidated).toBe(true);
    client.clear();
  });
});
