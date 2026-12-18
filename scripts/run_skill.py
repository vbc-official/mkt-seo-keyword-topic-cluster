#!/usr/bin/env python3
"""Python runner and input validator for mkt-seo-keyword-topic-cluster."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
