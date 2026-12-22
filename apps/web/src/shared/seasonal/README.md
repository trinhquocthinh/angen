# Giao diện mùa lễ hội (AN GEN)

Tự động kích hoạt hằng năm theo giờ Việt Nam (`Asia/Ho_Chi_Minh`):

- **Mùa Noel**: từ **01/12 00:00** đến hết **26/12 23:59** (`isChristmasSeason`).
- **Mùa Tết Nguyên Đán**: từ **01/01 00:00** đến hết **cuối tháng 2 23:59** (gồm cả 29/02 năm nhuận, `isTetSeason`).
- Ngoài hai khoảng thời gian trên giao diện giữ nguyên mặc định.

## Kiểm thử nhanh (QA)

Thêm query string vào URL để bật hoặc tắt bất kể ngày hiện tại (ghi nhớ trong `sessionStorage` theo phiên):

- Bật ép mùa Noel: `?season=noel`
- Bật ép mùa Tết Nguyên Đán: `?season=tet`
- Tắt ép: `?season=off`

## 1. Bộ 6 icon 3D thay thế icon trong app

- **Noel**: `apps/web/public/images/seasonal/noel/{today,profiles,documents,household,add,logo-hat}.svg`
- **Tết Nguyên Đán (Mẫu 3 — Mai Đào & Nón Lá)**: `apps/web/public/images/seasonal/tet/{today,profiles,documents,household,add,logo-hat}.svg`
  - `today.svg`: lịch xanh ngọc AN GEN + viên thuốc + nhánh hoa đào hồng & hoa mai vàng vắt ngang đầu lịch.
  - `profiles.svg`: cặp đôi mặc Áo Dài hồng đào (đội Nón Lá mini đính hoa đào) & Áo Dài vàng mai.
  - `documents.svg`: bảng kẹp xanh ngọc AN GEN + kẹp vàng + đôi bông đào-mai.
  - `household.svg`: ngôi nhà mái xanh ngọc AN GEN + hoa đào-mai trên mái + tràng pháo đỏ mini.
  - `add.svg`: nút tròn xanh ngọc AN GEN viền nét đứt vàng + đôi bông đào-mai hai góc.
  - `logo-hat.svg`: Nón Lá Việt Nam 3D mini đính hoa đào hồng gắn góc trên phải logo.

`RoleNavigationIcon` dùng `seasonalNavIconSrc(id, season, fallback)` và `RoleNavigationAddLink` dùng `seasonalAddIconSrc(season)` kết hợp hook `useSeasonalTheme()`.

## 2. Phụ kiện gắn góc logo (`SeasonalLogoHat`)

Tự động chọn `/images/seasonal/noel/logo-hat.svg` (mũ Noel) hoặc `/images/seasonal/tet/logo-hat.svg` (Nón Lá Tết) tại Desktop topbar (`ProfileTopbar`), Mobile topbar (`MobileTopbar`) và các màn xác thực (`LoginBrand`, `AuthBrand`).

## 3. Hiệu ứng chỉ ở Header desktop, Bottom Tab di động & Màn Login

Tất cả lớp trang trí đều `lazy()` (giữ ngân sách JS ban đầu `< 200 KB`), `aria-hidden="true"`, `pointer-events: none`, chỉ animate `transform`/`opacity`, dùng mảng cố định (không `Math.random`), tự tắt chuyển động khi `@media (prefers-reduced-motion: reduce)` và hỗ trợ cả Light/Dark theme qua CSS custom properties trong `apps/web/src/shared/styles/tokens.css`:

- **Noel (Mẫu 5)**: `SeasonalSnowEdgeContent` — viền tuyết đọng, nhũ băng hai góc, sao băng và tuyết rơi xanh băng; mũ tuyết tab đang chọn (`.seasonal-tab-snow-cap`).
- **Tết Nguyên Đán Header & Bottom Tab (Mẫu 3)**: `SeasonalTetEdgeContent` — cành mai vàng (trái) & cành đào hồng (phải) ôm viền trên header, hai tràng pháo đỏ treo góc đung đưa kèm tia lửa, pháo hoa pastel nở luân phiên dọc viền header & hai bên thanh menu dưới (chừa khoảng cho nút `+`), cánh hoa mai/đào & xác pháo rơi nhẹ; điểm nhấn tab đang chọn là nhánh hoa đào-mai (`.seasonal-tab-tet-cap`).
- **Tết Nguyên Đán màn Login (Mẫu 4 — Ngọc Bích Pháo Hoa)**: `SeasonalTetLoginDecor` + `login-seasonal-tet.css` — Desktop dùng nền xanh ngọc đậm AN GEN cho cột trái cùng viền chỉ vàng 4 góc, badge _Xuân Như Ý_, tràng pháo đỏ góc trên phải và 3 cụm pháo hoa vàng-đào-ngọc bích; Mobile dùng vòm xanh ngọc đậm phía sau logo + 2 cụm pháo hoa hai bên, giữ thẻ form nhập liệu sạch sẽ rõ nét.
