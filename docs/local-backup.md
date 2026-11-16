# Sao luu truoc khi xoa ban local

Ban don dep ngay 2026-11-16 giu lai ma nguon, tai lieu, scripts van hanh,
anh dang dung va database local. Cache, dependencies va du lieu kiem thu
khong can tai len Google Drive.

## Can luu rieng tren Google Drive

1. `.data/backup-for-drive-2026-11-16/pawshion.sqlite`: ban sao nhat quan
   duoc tao bang SQLite backup API va da qua `PRAGMA integrity_check`.
   Chi can tep nay de khoi phuc database local tai thoi diem sao luu.
   Neu tiep tuc thay doi du lieu, can tao ban sao moi truoc khi xoa project.
2. Cac tep `.env*` neu ban tao sau nay. Luc don dep khong co tep `.env*`
   o thu muc goc. Neu cau hinh nam tren hosting, luu rieng gia tri cua
   `DATABASE_URL`, `RESEND_API_KEY`, `PAWSHION_EMAIL_FROM`,
   `PAWSHION_APP_URL` va `PAWSHION_DATA_DIR` (neu co su dung).
   Khong commit gia tri bi mat vao Git, ke ca repo private.
3. Ban export/backup PostgreSQL tu nha cung cap neu website dang dung
   `DATABASE_URL`. Database SQLite local khong chua du lieu PostgreSQL.
4. Tai nguyen goc nam ngoai repository, neu co: file thiet ke, anh goc,
   tai lieu kinh doanh. Chung khong duoc bao gom trong ban clone Git.

Database va cau hinh co the chua du lieu rieng tu; gioi han quyen truy cap
thu muc Google Drive chua ban sao luu.

## Khoi phuc

1. Clone repository va chuyen den dung branch/commit.
2. Chay `npm ci` de cai dependencies theo `package-lock.json`.
3. Khoi phuc cau hinh moi truong neu can.
4. Neu dung SQLite local, dung ung dung, tao `.data/` va chep tep backup
   thanh `.data/pawshion.sqlite` trong mot thu muc du lieu sach. Khong ghep
   tep backup voi cac tep WAL/SHM cu. Neu dung `PAWSHION_DATA_DIR`, khoi phuc
   vao thu muc do. Neu dung PostgreSQL, khoi phuc qua nha cung cap database.
5. Chay `npm run dev`, hoac `npm run build` roi `npm start`.

Chi xoa toan bo thu muc local sau khi xac nhan commit da duoc push len
remote va cac ban sao luu rieng da duoc tai len Google Drive.
