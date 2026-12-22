const VIETNAM_MONTH_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Ho_Chi_Minh',
  month: 'numeric',
});

const TET_START_MONTH = 1;
const TET_END_MONTH = 2;

/** Kiểm tra thời điểm có nằm trong mùa Tết Nguyên Đán (từ tháng 1 đến hết tháng 2 giờ Việt Nam) hay không. */
export function isTetSeason(now: Date = new Date()): boolean {
  if (Number.isNaN(now.getTime())) return false;

  const month = Number(VIETNAM_MONTH_FORMATTER.format(now));
  return month >= TET_START_MONTH && month <= TET_END_MONTH;
}
