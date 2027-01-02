$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8

# Генератор поискового индекса: читает HTML страниц и пишет search-index.js
# Запуск: powershell -NoProfile -ExecutionPolicy Bypass -File tools/build-search.ps1

$repo = Split-Path -Parent $PSScriptRoot
if (-not $repo) { $repo = (Get-Location).Path }

$files = @(
  'brain.html',
  'neurons.html',
  'learning.html',
  'language.html',
  'vision.html',
  'memory.html',
  'emotions.html',
  'sleep.html',
  'brain-encyclopedia.html',
  'ai.html',
  'how-ai.html',
  'creativity.html',
  'music.html',
  'games.html',
  'science.html',
  'ai-medicine.html',
  'ai-life.html',
  'encyclopedia.html',
  'compare.html',
  'facts.html',
  'neurotech.html',
  'robots.html',
  'intelligence.html',
  'timeline.html',
  'ai-industry.html',
  'ai-infrastructure.html',
  'safety.html'
)

$groupByPage = @{
  'brain.html' = 'Brain человека'
  'neurons.html' = 'Brain человека'
  'learning.html' = 'Brain человека'
  'language.html' = 'Brain человека'
  'vision.html' = 'Brain человека'
  'memory.html' = 'Brain человека'
  'emotions.html' = 'Brain человека'
  'sleep.html' = 'Brain человека'
  'brain-encyclopedia.html' = 'Brain человека'
  'ai.html' = 'Искусственный интеллект'
  'how-ai.html' = 'Искусственный интеллект'
  'creativity.html' = 'Искусственный интеллект'
  'music.html' = 'Искусственный интеллект'
  'games.html' = 'Искусственный интеллект'
  'science.html' = 'Искусственный интеллект'
  'ai-medicine.html' = 'Искусственный интеллект'
  'ai-life.html' = 'Искусственный интеллект'
  'encyclopedia.html' = 'Искусственный интеллект'
  'compare.html' = 'Сравнение и факты'
  'facts.html' = 'Сравнение и факты'
  'neurotech.html' = 'Технологии и будущее'
  'robots.html' = 'Технологии и будущее'
  'intelligence.html' = 'Технологии и будущее'
  'timeline.html' = 'Технологии и будущее'
  'ai-industry.html' = 'Индустрия ИИ'
  'ai-infrastructure.html' = 'Индустрия ИИ'
  'safety.html' = 'Индустрия ИИ'
}

function Get-PlainText([string]$html) {
  $text = [regex]::Replace($html, '(?s)<svg\b.*?</svg>', ' ')
  $text = [regex]::Replace($text, '<[^>]+>', ' ')
  $text = [System.Net.WebUtility]::HtmlDecode($text)
  $text = [regex]::Replace($text, '\s+', ' ').Trim()
  return $text
}

function Escape-Json([string]$value) {
  $v = $value.Replace('\', '\\').Replace('"', '\"')
  $v = [regex]::Replace($v, '[\x00-\x1F]', ' ')
  return $v
}

$items = New-Object System.Collections.ArrayList

foreach ($file in $files) {
  $path = Join-Path $repo $file
  if (-not (Test-Path $path)) { throw "Не найден файл: $path" }

  $html = [System.IO.File]::ReadAllText($path, [Text.Encoding]::UTF8)
  $mainMatch = [regex]::Match($html, '(?s)<main\b[^>]*>(.*?)</main>')
  if (-not $mainMatch.Success) { throw "В файле $file нет <main>" }
  $main = $mainMatch.Groups[1].Value
  $main = [regex]::Replace($main, '(?s)<!--.*?-->', '')
  $main = [regex]::Replace($main, '(?s)<svg\b.*?</svg>', ' ')

  $headingMatches = [regex]::Matches($main, '(?s)<h([12])\b([^>]*)>(.*?)</h\1>')
  $headings = @()
  foreach ($m in $headingMatches) {
    $attrs = $m.Groups[2].Value
    if ($attrs -notmatch 'section-title|subheading') { continue }
    $idMatch = [regex]::Match($attrs, 'id="([^"]+)"')
    $anchor = if ($idMatch.Success) { $idMatch.Groups[1].Value } else { '' }
    $title = Get-PlainText $m.Groups[3].Value
    if (-not $title) { continue }
    $headings += [pscustomobject]@{
      Index = $m.Index
      End = $m.Index + $m.Length
      Level = $m.Groups[1].Value
      Anchor = $anchor
      Title = $title
    }
  }

  if ($headings.Count -eq 0) { continue }
  $pageTitle = ($headings | Where-Object { $_.Level -eq '1' } | Select-Object -First 1).Title
  if (-not $pageTitle) { $pageTitle = $headings[0].Title }
  $groupTitle = $groupByPage[$file]
  if (-not $groupTitle) { $groupTitle = '' }
  $countBefore = $items.Count

  for ($i = 0; $i -lt $headings.Count; $i++) {
    $h = $headings[$i]
    $start = $h.End
    $end = if ($i + 1 -lt $headings.Count) { $headings[$i + 1].Index } else { $main.Length }
    if ($end -lt $start) { $end = $start }
    $rawBlock = $main.Substring($start, $end - $start)
    $rawBlock = [regex]::Replace($rawBlock, '(?s)<figcaption\b.*?</figcaption>', ' ')
    $text = Get-PlainText $rawBlock
    if ($text.Length -lt 25 -and $h.Level -ne '1') { continue }
    if ($text.Length -gt 8000) {
      $cut = $text.LastIndexOf(' ', 8000)
      if ($cut -lt 4000) { $cut = 8000 }
      $text = $text.Substring(0, $cut).Trim() + '…'
    }
    $url = $file
    if ($h.Anchor) { $url = $file + '#' + $h.Anchor }
    [void]$items.Add([pscustomobject]@{
      t = $h.Title
      p = $pageTitle
      g = $groupTitle
      u = $url
      x = $text
    })
  }

  Write-Output ("{0}: {1} blocks" -f $file, ($items.Count - $countBefore))
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('// Сгенерировано tools/build-search.ps1 — не редактируйте вручную.')
[void]$sb.AppendLine('window.SEARCH_INDEX = [')
for ($i = 0; $i -lt $items.Count; $i++) {
  $it = $items[$i]
  $line = '  {"t":"' + (Escape-Json $it.t) + '","p":"' + (Escape-Json $it.p) + '","g":"' + (Escape-Json $it.g) + '","u":"' + (Escape-Json $it.u) + '","x":"' + (Escape-Json $it.x) + '"}'
  if ($i -lt $items.Count - 1) { $line += ',' }
  [void]$sb.AppendLine($line)
}
[void]$sb.AppendLine('];')

$outPath = Join-Path $repo 'search-index.js'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($outPath, $sb.ToString(), $utf8NoBom)
Write-Output ("written search-index.js: {0} blocks, {1} KB" -f $items.Count, [math]::Round((Get-Item $outPath).Length / 1KB, 1))
