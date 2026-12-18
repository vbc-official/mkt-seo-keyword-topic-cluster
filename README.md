# Nghiên cứu từ khóa và kiến trúc Cụm chủ đề SEO (Topic Cluster)

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-seo-keyword-topic-cluster` | **Giấy phép:** MIT

Thiết kế chiến lược nghiên cứu từ khóa theo ý định tìm kiếm (Search Intent) và xây dựng kiến trúc Cụm chủ đề (Pillar Page - Cluster Content) nhằm tối đa hóa thẩm quyền chủ đề (Topical Authority) và tránh ăn thịt từ khóa.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Nghiên cứu từ khóa và kiến trúc Cụm chủ đề SEO (Topic Cluster)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Website mới xây dựng hoặc tái cấu trúc cần bản đồ từ khóa bài bản cho 6-12 tháng.
- Doanh nghiệp viết nhiều bài blog nhưng thứ hạng lẹt đẹt do thiếu liên kết nội bộ hoặc nhiều bài tự cạnh tranh nhau (Keyword Cannibalization).
- Đội ngũ SEO cần chia nhóm từ khóa theo phễu nhận thức (TOFU/MOFU/BOFU) gắn trực tiếp với tỷ lệ chuyển đổi.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-seo-keyword-topic-cluster` để thực hiện: Nghiên cứu từ khóa và kiến trúc Cụm chủ đề SEO (Topic Cluster)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Nghiên cứu từ khóa và kiến trúc Cụm chủ đề SEO (Topic Cluster)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Nghiên cứu từ khóa và kiến trúc Cụm chủ đề SEO (Topic Cluster)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nguyên lý Semantic Search, Entity SEO và Topical Authority của Google Search.
- Phân loại 4 nhóm ý định tìm kiếm (Search Intent): Informational, Navigational, Commercial Investigation và Transactional.
- Mô hình Hub-and-Spoke (Pillar Page & Topic Cluster) chuẩn kiến trúc thông tin website.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Lĩnh vực & Sản phẩm/Dịch vụ lõi** | Danh mục sản phẩm, dịch vụ mang lại doanh thu chính và biên lợi nhuận cao. |
| **Tên miền & Hiện trạng website** | URL website, danh sách bài viết/trang dịch vụ hiện có (nếu có) và chỉ số Domain Rating/Traffic hiện tại. |
| **Dữ liệu từ khóa thô (nếu có)** | File xuất từ Google Search Console, Ahrefs, Semrush hoặc Google Keyword Planner. |
| **3-5 đối thủ SEO hàng đầu** | Tên miền các đối thủ đang đứng Top Google ở nhóm từ khóa mục tiêu. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Lĩnh vực & Sản phẩm/Dịch vụ lõi": "<Danh mục sản phẩm, dịch vụ mang lại doanh thu ch>",
  "Tên miền & Hiện trạng website": "<URL website, danh sách bài viết/trang dịch vụ hi>",
  "Dữ liệu từ khóa thô (nếu có)": "<File xuất từ Google Search Console, Ahrefs, Semr>",
  "3-5 đối thủ SEO hàng đầu": "<Tên miền các đối thủ đang đứng Top Google ở nhóm>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định Seed Keywords và Khai thác không gian chủ đề
  - Liệt kê 5-10 chủ đề hạt giống (Seed Topics) gắn trực tiếp với giải pháp của doanh nghiệp.
  - Mở rộng bộ từ khóa từ Google Suggest, People Also Ask (PAA), tìm kiếm liên quan và dữ liệu đối thủ, thu thập cả từ khóa dài (Long-tail).

### Bước 2: Phân loại Search Intent và Gắn thẻ Phễu (TOFU/MOFU/BOFU)
  - Kiểm tra SERP thực tế cho các từ khóa chính để xác định đúng Search Intent (bài hướng dẫn, danh sách so sánh, hay trang bán hàng).
  - Gắn nhãn giai đoạn phễu: TOFU (nhận biết vấn đề), MOFU (so sánh giải pháp, đánh giá), BOFU (mua hàng, báo giá, đặt lịch).

### Bước 3: Gom nhóm từ khóa (Clustering) và Chống ăn thịt từ khóa
  - Gom các từ khóa có cùng SERP (trùng >= 3-4 URL trong Top 10) vào cùng một bài viết/URL duy nhất.
  - Ánh xạ (Mapping) mỗi nhóm từ khóa vào 1 URL cụ thể (URL mới hoặc URL hiện có cần tối ưu) để đảm bảo nguyên tắc 1 Intent = 1 URL.

### Bước 4: Thiết kế kiến trúc Pillar Page - Cluster Content
  - Chọn 1 từ khóa bao quát (Head Term) làm Pillar Page (trang trụ cột tổng quan, dài và chuyên sâu).
  - Sắp xếp 6-15 bài Cluster xoay quanh các khía cạnh hẹp của Pillar, thiết kế sơ đồ Internal Link 2 chiều (Cluster trỏ về Pillar với anchor text chính xác, Pillar trỏ xuống từng Cluster).

### Bước 5: Chấm điểm ưu tiên (Keyword Priority) và Lập lộ trình xuất bản
  - Ưu tiên triển khai theo công thức: Giá trị kinh doanh x Cơ hội thắng (KD thấp/trung bình, có Search Volume thực) trước, từ khóa cạnh tranh cao làm sau.
  - Xuất bảng Content Plan gồm: Nhóm Cluster, URL mục tiêu, Từ khóa chính, Từ khóa phụ, Search Intent, Volume, KD và Thứ tự ưu tiên.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc Gom nhóm SERP Overlap: Hai từ khóa có từ 3 kết quả URL giống nhau trở lên trên trang 1 Google thì gộp chung 1 bài viết, không tách 2 bài.
- Công thức Điểm ưu tiên từ khóa: Priority Score = (Business Value [1-3] x Search Volume Tier [1-3]) / Keyword Difficulty Factor.
- Quy tắc Liên kết nội bộ Cluster: 100% bài Cluster phải có liên kết trỏ về Pillar Page ở phần đầu hoặc thân bài, và liên kết chéo sang 2-3 Cluster liên quan cùng tầng.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chạy theo từ khóa có Search Volume cao nhưng sai đối tượng hoặc không mang lại chuyển đổi.
- [!] Tạo quá nhiều bài viết trùng ý định tìm kiếm (ví dụ: 'cách chăm sóc da khô' và 'bí quyết dưỡng da khô') gây ăn thịt từ khóa.
- [!] Bỏ qua việc kiểm tra SERP thực tế nên viết bài blog chia sẻ cho từ khóa mà Google chỉ hiển thị trang danh mục sản phẩm.

### Checklist đầu ra bắt buộc
- [ ] Bản đồ kiến trúc Topic Cluster (Sơ đồ Pillar - Cluster và quy tắc Internal Link).
- [ ] Bảng Keyword Mapping đầy đủ cột: Cluster, Từ khóa chính, Từ khóa phụ, Volume, KD, Intent, Phễu, URL mục tiêu.
- [ ] Danh sách xung đột từ khóa hiện tại cần gộp hoặc chuyển hướng (nếu website đã có bài cũ).
- [ ] Lộ trình triển khai nội dung 3 tháng đầu ưu tiên nhóm BOFU và Quick-wins.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-seo-keyword-topic-cluster.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-seo-keyword-topic-cluster` (Windows) hoặc `~/.gemini/config/plugins/mkt-seo-keyword-topic-cluster` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-seo-keyword-topic-cluster/` vào `.agents/skills/mkt-seo-keyword-topic-cluster` hoặc `.claude/skills/mkt-seo-keyword-topic-cluster`.

### Cấu trúc tệp trong Repository
```text
mkt-seo-keyword-topic-cluster/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-seo-keyword-topic-cluster/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
