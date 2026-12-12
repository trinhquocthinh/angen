import { MyConsentSection } from './components/MyConsentSection';
import { createMyConsentRepository } from '../infrastructure/createMyConsentRepository';
import { useProfileSessionRecovery } from '../application/useProfileSessionRecovery';
import { useState } from 'react';
import { OnboardingChecklist } from '@src/features/guide/presentation/checklist/OnboardingChecklist';
import { useCurrentSession } from '@src/features/auth/application/useCurrentSession';
import { fetchCurrentSession } from '@src/features/auth/infrastructure/fetchCurrentSession';
import { useProfilesWorkspace } from '../application/useProfilesWorkspace';
import type { ProfileListItem } from '../application/ports';
import { createProfilesRepository } from '../infrastructure/createProfilesRepository';
import { ProfileFrame } from './components/ProfileFrame';
import { ProfilesContent } from './components/ProfilesContent';
import { ProfileDialogs } from './components/ProfileDialogs';
import { HomeHeading } from './components/HomeHeading';
import { ProfileSearch } from './components/ProfileSearch';
import { HomeFamilyUsageSection } from './components/HomeFamilyUsageSection';
import './profiles.css';
const repository = createProfilesRepository();
const consentRepository = createMyConsentRepository();

type DialogState = { kind: 'consent' | 'link' | 'delete'; profile: ProfileListItem } | null;

// E37-S4-T7: màn Hồ sơ gia đình chỉ dành cho main (member được chuyển sang /me/medications ở route).
export function HomePage() {
  const session = useCurrentSession(fetchCurrentSession);
  const workspace = useProfilesWorkspace(repository, session.data);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [withdrawing, setWithdrawing] = useState(false);
  useProfileSessionRecovery(workspace.profiles.error ?? workspace.accounts.error ?? workspace.create.error);
  if (!session.data || session.data.role !== 'main') return null;
  const profiles = workspace.profiles.data ?? [];
  const subtitle = workspace.profiles.isSuccess
    ? `${profiles.length} hồ sơ thành viên`
    : 'Sổ tay sức khỏe gia đình';
  const close = () => setDialog(null);
  return (
    <ProfileFrame session={session.data} profiles={profiles} logout={workspace.logout}>
      <div className="profile-home-shell flex flex-col gap-6 pb-8">
        <ProfileSearch profiles={profiles} className="lg:hidden" />
        <HomeHeading familyName={session.data.family?.name} subtitle={subtitle} canCreate />
        <HomeFamilyUsageSection session={session.data} />
        {workspace.profiles.isSuccess && (
          <OnboardingChecklist
            session={session.data}
            profiles={profiles}
            onLinkProfile={(profile) => setDialog({ kind: 'link', profile })}
          />
        )}
        <MyConsentSection
          repository={consentRepository}
          session={session.data}
          open={withdrawing}
          setOpen={setWithdrawing}
          showCard={false}
        />
        <ProfilesContent
          profiles={profiles}
          loading={workspace.profiles.isPending}
          error={workspace.profiles.isError}
          retry={() => void workspace.profiles.refetch()}
          onConsent={(profile) => setDialog({ kind: 'consent', profile })}
          onLink={(profile) => setDialog({ kind: 'link', profile })}
          onDelete={(profile) => setDialog({ kind: 'delete', profile })}
          ownProfileId={session.data.account.healthProfileId}
          onWithdraw={() => setWithdrawing(true)}
        />
      </div>
      <ProfileDialogs
        session={session.data}
        repository={repository}
        profiles={profiles}
        consent={dialog?.kind === 'consent' ? dialog.profile : null}
        linking={dialog?.kind === 'link' ? dialog.profile : null}
        deleting={dialog?.kind === 'delete' ? dialog.profile : null}
        closeConsent={close}
        closeLink={close}
        closeDelete={close}
      />
    </ProfileFrame>
  );
}
