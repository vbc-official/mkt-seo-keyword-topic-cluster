#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="152"
SKILL_SLUG="mkt-seo-keyword-topic-cluster"
REPO_URL="https://github.com/vbc-official/mkt-seo-keyword-topic-cluster.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Lĩnh vực & Sản phẩm/Dịch vụ lõi" "Danh mục sản phẩm, dịch vụ mang lại doanh thu chính và biên lợi nhuận cao."
  printf '  - %s: %s\n' "Tên miền & Hiện trạng website" "URL website, danh sách bài viết/trang dịch vụ hiện có (nếu có) và chỉ số Domain Rating/Traffic hiện tại."
  printf '  - %s: %s\n' "Dữ liệu từ khóa thô (nếu có)" "File xuất từ Google Search Console, Ahrefs, Semrush hoặc Google Keyword Planner."
  printf '  - %s: %s\n' "3-5 đối thủ SEO hàng đầu" "Tên miền các đối thủ đang đứng Top Google ở nhóm từ khóa mục tiêu."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bản đồ kiến trúc Topic Cluster (Sơ đồ Pillar - Cluster và quy tắc Internal Link)."
  printf '%s\n' "2. [ ] Bảng Keyword Mapping đầy đủ cột: Cluster, Từ khóa chính, Từ khóa phụ, Volume, KD, Intent, Phễu, URL mục tiêu."
  printf '%s\n' "3. [ ] Danh sách xung đột từ khóa hiện tại cần gộp hoặc chuyển hướng (nếu website đã có bài cũ)."
  printf '%s\n' "4. [ ] Lộ trình triển khai nội dung 3 tháng đầu ưu tiên nhóm BOFU và Quick-wins."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
