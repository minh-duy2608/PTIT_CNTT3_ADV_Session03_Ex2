## C3. So với bản lưu trước khi commit bước 1

- Mức AI: AI-0 (tự chạy lệnh, tự sửa; không nhờ AI)
- Mức: Cơ bản (bắt buộc khi được giao)
- Kiến thức: bước giữ nguyên kết quả làm trước, so với bản lưu, commit sau mỗi bước đạt (Lesson 03)

**Bối cảnh.** Nam chia việc lớn của chị Linh thành nhiều bước. Bước 1: "Gom dòng việc và tiêu đề phần Sắp đến hạn vào một chỗ để báo cáo chung và báo cáo riêng dùng chung; kết quả hai báo cáo giữ nguyên." Nam lưu báo cáo chung vào `ban_luu.txt` rồi giao bước 1. Agent báo: "Xong bước 1, 4/4 test qua, báo cáo không đổi." Nam nhìn qua thấy giống, định commit.

**Yêu cầu.** Trong Git Bash, so báo cáo chung với bản lưu. Tìm dòng khác, tự sửa `src/report.js` tới khi lệnh so không in gì, giữ phần dùng chung agent đã gom; kiểm thêm báo cáo riêng của Bình. Rồi commit đúng một commit, thông điệp bắt đầu bằng `Bước 1:`. Không sửa `ban_luu.txt`. Trong `tra_loi.md`, ghi kết quả lệnh so trước và sau khi sửa, dòng đã sửa.

**Đầu vào.** Trong `C3/starter`, chạy `node tao_repo.js`: được `C3/todo-c3` (1 commit, `src/report.js` đã đổi, có `ban_luu.txt`).

**Đầu ra.** Repo `todo-c3`, `tra_loi.md`. Kết quả mong đợi:

| Lệnh (Git Bash, trong `todo-c3`) | Thấy |
|---|---|
| `node src/app.js 2026-12-11 \| diff ban_luu.txt -` | không in gì |
| `git log --oneline` | 2 dòng, dòng trên cùng bắt đầu bằng `Bước 1:` |
| `git status --short` | không in gì |

**Tự kiểm.** Trong thư mục `C3`, chạy `node kiem_tra.js`. Dựng lại repo: `node tao_repo.js --lam-lai`.
