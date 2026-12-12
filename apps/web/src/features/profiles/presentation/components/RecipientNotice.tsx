import { Link } from '@tanstack/react-router';

export function RecipientNotice({ showLinks = false }: { showLinks?: boolean }) {
  return (
    <section className="rounded-2xl bg-surface p-8" aria-labelledby="recipient-notice-title">
      <h2 id="recipient-notice-title" className="auth-heading text-heading-2 text-accent">
        Bạn là thành viên nhận nhắc thuốc
      </h2>
      <p className="mt-4 text-caption text-text-secondary">
        Tài khoản này chỉ nhận nhắc thuốc. Người chăm sóc chính trong gia đình quản lý hồ sơ sức khỏe và gửi
        liên kết xác nhận.
      </p>
      {showLinks && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            to="/family/home"
            className="inline-flex min-h-11 items-center rounded-2xl border border-border bg-bg px-4 text-button-secondary font-semibold text-accent hover:bg-accent-soft"
          >
            Nhà của tôi
          </Link>
          <Link
            to="/account"
            className="inline-flex min-h-11 items-center rounded-2xl border border-border bg-bg px-4 text-button-secondary font-semibold text-accent hover:bg-accent-soft"
          >
            Tài khoản
          </Link>
        </div>
      )}
    </section>
  );
}
