// Bài C3 - dựng repo luyện tập todo-c3 (chạy một lần, trong thư mục C3/starter):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', '..', 'cong_cu', 'du_an_mau.js'));
const B = require(path.join(__dirname, '..', '..', 'cong_cu', 'ban_agent.js'));

M.taoRepo(path.join(__dirname, '..', 'todo-c3'), [M.COMMIT_GOC], {
  // Nam lưu báo cáo chung trước khi giao bước 1 (git bỏ qua tệp này)
  'ban_luu.txt': M.BAN_LUU,
  // Agent làm bước 1, chưa commit
  ...B.c3Agent(),
});
