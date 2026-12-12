import { useCurrentSession } from '@src/features/auth/application/useCurrentSession';
import { fetchCurrentSession } from '@src/features/auth/infrastructure/fetchCurrentSession';
import { OnboardingTour } from '@src/features/guide/presentation/tour/OnboardingTour';
import { useProfilesWorkspace } from '@src/features/profiles/application/useProfilesWorkspace';
import { useProfileSessionRecovery } from '@src/features/profiles/application/useProfileSessionRecovery';
import { createProfilesRepository } from '@src/features/profiles/infrastructure/createProfilesRepository';
import { ProfileFrame } from '@src/features/profiles/presentation/components/ProfileFrame';
import { RecipientNotice } from '@src/features/profiles/presentation/components/RecipientNotice';
import { HomePage } from '@src/features/profiles/presentation/HomePage';
import { TodayHeader } from './TodayHeader';
import { WeeklyDosesBoard } from './WeeklyDosesBoard';
import '@src/features/profiles/presentation/profiles.css';
import '@src/shared/styles/reminders.css';
import './today.css';

const repository = createProfilesRepository();

// E37-S4-T7: chỉ main chưa có dữ liệu thuốc rơi về HomePage; member tuyệt đối không render HomePage.
function shouldRedirectToHome(session: NonNullable<ReturnType<typeof useCurrentSession>['data']>): boolean {
  return !session.family || (session.role === 'main' && session.hasMedicationData === false);
}

export function TodayPage() {
  const current = useCurrentSession(fetchCurrentSession);
  const workspace = useProfilesWorkspace(repository, current.data);
  useProfileSessionRecovery(workspace.profiles.error);
  const session = current.data;
  if (!session) return null;
  if (shouldRedirectToHome(session)) {
    return (
      <>
        <HomePage />
        <OnboardingTour session={session} firstProfileId={null} />
      </>
    );
  }
  const main = session.role === 'main';
  const profiles = main && workspace.profiles.isSuccess ? workspace.profiles.data : [];
  const hasLinkedProfile = Boolean(session.account.healthProfileId);
  const scopeKey = `${session.account.id}:${session.family?.id ?? ''}:${session.account.healthProfileId}`;
  return (
    <ProfileFrame session={session} profiles={profiles} logout={workspace.logout}>
      <div className="today-shell flex flex-col gap-5 font-sans text-body">
        <TodayHeader main={main} hasLinkedProfile={hasLinkedProfile} />
        {!main && !hasLinkedProfile ? (
          <RecipientNotice showLinks />
        ) : (
          <WeeklyDosesBoard key={scopeKey} session={session} />
        )}
      </div>
      {(!main || !workspace.profiles.isPending) && (
        <OnboardingTour session={session} firstProfileId={profiles[0]?.id ?? null} />
      )}
    </ProfileFrame>
  );
}
