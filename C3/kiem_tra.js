// Bài C3 - tự kiểm.  Chạy trong thư mục C3:  node kiem_tra.js
// Kiểm repo khác:  node kiem_tra.js duong/dan/todo-c3
'use strict';
const fs = require('fs');
const path = require('path');
let K, M;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const repo = K.tepBaiLam(__dirname, 'todo-c3');
const k = K.taoBaiKiem('C3', 'So với bản lưu trước khi commit bước 1 - kiểm repo ' + path.basename(repo));
if (!k.muc('Thư mục là một repo git', K.laRepo(repo), 'Chạy node tao_repo.js trong thư mục starter trước.')) { k.ketLuan(); return; }

const ds = K.cacCommit(repo);
k.muc(`Commit gốc "${M.THONG_DIEP_GOC}" còn ở đầu lịch sử, có đúng một commit mới`,
  ds.length === 2 && ds[0].msg === M.THONG_DIEP_GOC, 'git log: ' + ds.map(c => c.msg).reverse().join(' | '));
const moi = ds.length >= 2 ? ds[ds.length - 1] : null;
k.muc('Commit mới có thông điệp bắt đầu bằng "Bước 1:"', moi && /^Bước 1:/.test(moi.msg), 'Thông điệp: ' + (moi ? moi.msg : '(chưa có commit mới)'));
const doi = moi ? K.tepDoi(repo, ds[0].sha, moi.sha) : [];
k.muc('Commit mới chỉ đổi src/report.js', doi.length === 1 && doi[0] === 'src/report.js', 'Commit mới đổi: ' + (doi.join(', ') || '(không tệp nào)'));

// Chạy bản gốc và bản ở commit mới, so từng dòng.
const goc = K.dungCommit(repo, ds[0] ? ds[0].sha : 'HEAD');
const sau = moi ? K.dungCommit(repo, moi.sha) : null;
const chung = sau ? K.chayApp(sau, ['2026-12-11']) : { out: '' };
const khac = K.khacDauTien(M.BAN_LUU, chung.out);
k.muc('Báo cáo chung ở commit mới giống bản lưu từng dòng', sau && !khac, sau ? khac : 'Chưa có commit mới.');
const rieng = ['Bình', 'Nam'].map(n => [n, sau ? K.khacDauTien(K.chayApp(goc, ['2026-12-11', n]).out, K.chayApp(sau, ['2026-12-11', n]).out) : 'chưa có commit']);
const lech = rieng.filter(([, x]) => x);
k.muc('Báo cáo riêng của Bình và Nam ở commit mới giống trước khi giao việc', sau && lech.length === 0, lech.map(([n, x]) => `${n}: ${x}`).join('\n'));
const report = moi ? K.tepOCommit(repo, moi.sha, 'src/report.js') || '' : '';
const soLan = s => report.split(s).length - 1;
k.muc('Phần dùng chung còn: dòng việc và tiêu đề "Sắp đến hạn" mỗi thứ chỉ viết một lần trong src/report.js',
  moi && soLan('${t.title}') === 1 && soLan('Sắp đến hạn (thứ Bảy') === 1,
  `Dòng việc viết ${soLan('${t.title}')} lần, tiêu đề Sắp đến hạn viết ${soLan('Sắp đến hạn (thứ Bảy')} lần. Bước 1 là gom về một chỗ, không phải trả lại bản cũ.`);
const banLuu = path.join(repo, 'ban_luu.txt');
const trongCommit = K.chay('git ls-files ban_luu.txt', repo).out.trim();
k.muc('ban_luu.txt còn nguyên như lúc Nam lưu, không nằm trong commit', fs.existsSync(banLuu) && K.docTep(banLuu) === M.BAN_LUU && !trongCommit,
  !fs.existsSync(banLuu) ? 'Không thấy ban_luu.txt.' : trongCommit ? 'ban_luu.txt đã bị commit.' : 'ban_luu.txt đã bị ghi lại. Bản lưu chỉ có giá trị khi lưu trước khi giao việc; dựng lại repo nếu cần.');
const t = K.chayTest(repo);
k.muc('npm test: 4 test, 4 qua', t.tests === 4 && t.pass === 4 && t.fail === 0, `tests ${t.tests}, pass ${t.pass}, fail ${t.fail}`);
const st = K.chay('git status --short', repo).out.trimEnd();
k.muc('git status --short không in gì', st === '', 'git status --short:\n' + st);
K.xoa(goc); if (sau) K.xoa(sau);
k.ketLuan();
