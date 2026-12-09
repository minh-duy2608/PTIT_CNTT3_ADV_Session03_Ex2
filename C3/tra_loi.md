# Trả lời bài C3

## 1. Kết quả so báo cáo chung với `ban_luu.txt` trước khi sửa

Khi chạy `node src/app.js 2026-12-11` và so từng dòng với `ban_luu.txt`, hai bản khác nhau đúng 1 dòng tại dòng 11:

- Trong `ban_luu.txt`: `Sắp đến hạn (thứ Bảy – thứ Hai):` (dùng dấu en-dash `–`, U+2013)
- Trong báo cáo do `src/app.js` in ra: `Sắp đến hạn (thứ Bảy - thứ Hai):` (agent đã đổi nhầm sang dấu gạch nối `-`, U+002D)

Kết quả tương đương của lệnh `node src/app.js 2026-12-11 | diff ban_luu.txt -`:

```diff
11c11
< Sắp đến hạn (thứ Bảy – thứ Hai):
---
> Sắp đến hạn (thứ Bảy - thứ Hai):
```

*(Lưu ý: trong môi trường sandbox Windows, MSYS2 `bash.exe` của Git Bash bị lỗi `NtCreateDirectoryObject ... 0xC0000022`, nên việc đối chiếu từng dòng đã được kiểm tra trực tiếp bằng Node.js `fs.readFileSync('ban_luu.txt', 'utf8')` so với đầu ra của `node src/app.js 2026-12-11`.)*

## 2. Dòng đã sửa trong `src/report.js`

Giữ nguyên phần dùng chung `line` và `SOON_TITLE` mà agent đã gom, chỉ sửa lại ký tự dấu gạch nối tại dòng 24 của `src/report.js`:

- Trước khi sửa:
  ```js
  const SOON_TITLE = 'Sắp đến hạn (thứ Bảy - thứ Hai):';
  ```
- Sau khi sửa:
  ```js
  const SOON_TITLE = 'Sắp đến hạn (thứ Bảy – thứ Hai):';
  ```

## 3. Kết quả sau khi sửa

- **So báo cáo chung với `ban_luu.txt`**: Khớp hoàn toàn từng byte/từng dòng (`EXACT_MATCH: true`), không còn sai khác (lệnh `diff` không in gì).
- **Kiểm tra báo cáo riêng của Bình** (`node src/app.js 2026-12-11 Bình`):
  ```text
  Báo cáo tuần của Bình đến 11/12/2026
  Quá hạn: 0
  Sắp đến hạn (thứ Bảy – thứ Hai):
  - Chuẩn bị demo · Bình · 14/12
  ```
- **Test** (`npm test`): 4/4 test qua.
- **Git**:
  - `git log --oneline`: 2 commit, commit mới nhất bắt đầu bằng `Bước 1:` (`8ea65df Bước 1: Gom dòng việc và tiêu đề Sắp đến hạn, sửa lại dấu gạch nối (–) khớp với bản lưu`), chỉ sửa `src/report.js`.
  - `git status --short`: không in gì (`ban_luu.txt` giữ nguyên và không nằm trong commit).
