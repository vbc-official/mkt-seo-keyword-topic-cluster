<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-seo-keyword-topic-cluster.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-seo-keyword-topic-cluster'
)

$ErrorActionPreference = 'Stop'
$SkillId = '152'
$SkillSlug = 'mkt-seo-keyword-topic-cluster'
$RepoUrl = 'https://github.com/vbc-official/mkt-seo-keyword-topic-cluster.git'

$RequiredInputs = @(
    @{ Field = 'Lĩnh vực & Sản phẩm/Dịch vụ lõi'; Detail = 'Danh mục sản phẩm, dịch vụ mang lại doanh thu chính và biên lợi nhuận cao.' },
    @{ Field = 'Tên miền & Hiện trạng website'; Detail = 'URL website, danh sách bài viết/trang dịch vụ hiện có (nếu có) và chỉ số Domain Rating/Traffic hiện tại.' },
    @{ Field = 'Dữ liệu từ khóa thô (nếu có)'; Detail = 'File xuất từ Google Search Console, Ahrefs, Semrush hoặc Google Keyword Planner.' },
    @{ Field = '3-5 đối thủ SEO hàng đầu'; Detail = 'Tên miền các đối thủ đang đứng Top Google ở nhóm từ khóa mục tiêu.' }
)
$Checklist = @(
    'Bản đồ kiến trúc Topic Cluster (Sơ đồ Pillar - Cluster và quy tắc Internal Link).',
    'Bảng Keyword Mapping đầy đủ cột: Cluster, Từ khóa chính, Từ khóa phụ, Volume, KD, Intent, Phễu, URL mục tiêu.',
    'Danh sách xung đột từ khóa hiện tại cần gộp hoặc chuyển hướng (nếu website đã có bài cũ).',
    'Lộ trình triển khai nội dung 3 tháng đầu ưu tiên nhóm BOFU và Quick-wins.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Nghiên cứu từ khóa và kiến trúc Cụm chủ đề SEO (Topic Cluster)'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
