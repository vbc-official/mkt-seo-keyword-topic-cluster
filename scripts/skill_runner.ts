import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "152",
  "slug": "mkt-seo-keyword-topic-cluster",
  "title": "Nghiên cứu từ khóa và kiến trúc Cụm chủ đề SEO (Topic Cluster)",
  "description": "Thiết kế chiến lược nghiên cứu từ khóa theo ý định tìm kiếm (Search Intent) và xây dựng kiến trúc Cụm chủ đề (Pillar Page - Cluster Content) nhằm tối đa hóa thẩm quyền chủ đề (Topical Authority) và tránh ăn thịt từ khóa.",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Lĩnh vực & Sản phẩm/Dịch vụ lõi",
      "detail": "Danh mục sản phẩm, dịch vụ mang lại doanh thu chính và biên lợi nhuận cao."
    },
    {
      "field": "Tên miền & Hiện trạng website",
      "detail": "URL website, danh sách bài viết/trang dịch vụ hiện có (nếu có) và chỉ số Domain Rating/Traffic hiện tại."
    },
    {
      "field": "Dữ liệu từ khóa thô (nếu có)",
      "detail": "File xuất từ Google Search Console, Ahrefs, Semrush hoặc Google Keyword Planner."
    },
    {
      "field": "3-5 đối thủ SEO hàng đầu",
      "detail": "Tên miền các đối thủ đang đứng Top Google ở nhóm từ khóa mục tiêu."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định Seed Keywords và Khai thác không gian chủ đề",
      "actions": [
        "Liệt kê 5-10 chủ đề hạt giống (Seed Topics) gắn trực tiếp với giải pháp của doanh nghiệp.",
        "Mở rộng bộ từ khóa từ Google Suggest, People Also Ask (PAA), tìm kiếm liên quan và dữ liệu đối thủ, thu thập cả từ khóa dài (Long-tail)."
      ]
    },
    {
      "stepTitle": "Phân loại Search Intent và Gắn thẻ Phễu (TOFU/MOFU/BOFU)",
      "actions": [
        "Kiểm tra SERP thực tế cho các từ khóa chính để xác định đúng Search Intent (bài hướng dẫn, danh sách so sánh, hay trang bán hàng).",
        "Gắn nhãn giai đoạn phễu: TOFU (nhận biết vấn đề), MOFU (so sánh giải pháp, đánh giá), BOFU (mua hàng, báo giá, đặt lịch)."
      ]
    },
    {
      "stepTitle": "Gom nhóm từ khóa (Clustering) và Chống ăn thịt từ khóa",
      "actions": [
        "Gom các từ khóa có cùng SERP (trùng >= 3-4 URL trong Top 10) vào cùng một bài viết/URL duy nhất.",
        "Ánh xạ (Mapping) mỗi nhóm từ khóa vào 1 URL cụ thể (URL mới hoặc URL hiện có cần tối ưu) để đảm bảo nguyên tắc 1 Intent = 1 URL."
      ]
    },
    {
      "stepTitle": "Thiết kế kiến trúc Pillar Page - Cluster Content",
      "actions": [
        "Chọn 1 từ khóa bao quát (Head Term) làm Pillar Page (trang trụ cột tổng quan, dài và chuyên sâu).",
        "Sắp xếp 6-15 bài Cluster xoay quanh các khía cạnh hẹp của Pillar, thiết kế sơ đồ Internal Link 2 chiều (Cluster trỏ về Pillar với anchor text chính xác, Pillar trỏ xuống từng Cluster)."
      ]
    },
    {
      "stepTitle": "Chấm điểm ưu tiên (Keyword Priority) và Lập lộ trình xuất bản",
      "actions": [
        "Ưu tiên triển khai theo công thức: Giá trị kinh doanh x Cơ hội thắng (KD thấp/trung bình, có Search Volume thực) trước, từ khóa cạnh tranh cao làm sau.",
        "Xuất bảng Content Plan gồm: Nhóm Cluster, URL mục tiêu, Từ khóa chính, Từ khóa phụ, Search Intent, Volume, KD và Thứ tự ưu tiên."
      ]
    }
  ],
  "rules": [
    "Quy tắc Gom nhóm SERP Overlap: Hai từ khóa có từ 3 kết quả URL giống nhau trở lên trên trang 1 Google thì gộp chung 1 bài viết, không tách 2 bài.",
    "Công thức Điểm ưu tiên từ khóa: Priority Score = (Business Value [1-3] x Search Volume Tier [1-3]) / Keyword Difficulty Factor.",
    "Quy tắc Liên kết nội bộ Cluster: 100% bài Cluster phải có liên kết trỏ về Pillar Page ở phần đầu hoặc thân bài, và liên kết chéo sang 2-3 Cluster liên quan cùng tầng."
  ],
  "pitfalls": [
    "Chạy theo từ khóa có Search Volume cao nhưng sai đối tượng hoặc không mang lại chuyển đổi.",
    "Tạo quá nhiều bài viết trùng ý định tìm kiếm (ví dụ: 'cách chăm sóc da khô' và 'bí quyết dưỡng da khô') gây ăn thịt từ khóa.",
    "Bỏ qua việc kiểm tra SERP thực tế nên viết bài blog chia sẻ cho từ khóa mà Google chỉ hiển thị trang danh mục sản phẩm."
  ],
  "checklist": [
    "Bản đồ kiến trúc Topic Cluster (Sơ đồ Pillar - Cluster và quy tắc Internal Link).",
    "Bảng Keyword Mapping đầy đủ cột: Cluster, Từ khóa chính, Từ khóa phụ, Volume, KD, Intent, Phễu, URL mục tiêu.",
    "Danh sách xung đột từ khóa hiện tại cần gộp hoặc chuyển hướng (nếu website đã có bài cũ).",
    "Lộ trình triển khai nội dung 3 tháng đầu ưu tiên nhóm BOFU và Quick-wins."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
