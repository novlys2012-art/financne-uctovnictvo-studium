$ErrorActionPreference = 'Stop'

$root = $PSScriptRoot
$requiredFiles = @(
  'index.html',
  'styles.css',
  'app.js',
  'README.md',
  'data\accounts.js',
  'data\modules-1-4.js',
  'data\modules-5-8.js',
  'data\agrofarma.js',
  'data\quizzes.js',
  'data\student-quizzes.js',
  'data\flashcards.js'
)

Write-Host "1. Kontrola existencie a UTF-8 kodovania suborov..."
foreach ($rel in $requiredFiles) {
  $full = Join-Path $root $rel
  if (-not (Test-Path -LiteralPath $full)) {
    throw "Chyba povinny subor: $rel"
  }
  $text = [System.IO.File]::ReadAllText($full, [System.Text.Encoding]::UTF8)
  if ($text.Length -lt 100) {
    throw "Subor je podozrivo kratky: $rel"
  }
  if ($text -match [char]0xFFFD) {
    throw "Najdeny poskodeny UTF-8 znak (U+FFFD) v subore: $rel"
  }
}

Write-Host "2. Kontrola referencii skriptov v index.html..."
$indexHtml = [System.IO.File]::ReadAllText((Join-Path $root 'index.html'), [System.Text.Encoding]::UTF8)
$expectedScripts = @(
  'data/accounts.js',
  'data/modules-1-4.js',
  'data/modules-5-8.js',
  'data/agrofarma.js',
  'data/quizzes.js',
  'data/student-quizzes.js',
  'data/flashcards.js',
  'app.js'
)
foreach ($sc in $expectedScripts) {
  if ($indexHtml -notmatch [regex]::Escape($sc)) {
    throw "V index.html chyba odkaz na skript: $sc"
  }
}
if ($indexHtml -match 'type\s*=\s*["'']module["'']') {
  throw "index.html nesmie pouzivat ES modules kvoli file:// kompatibilite"
}

Write-Host "3. Kontrola vyvazenia zatvoriek v JS suboroch..."
$jsFiles = @('app.js', 'data\accounts.js', 'data\modules-1-4.js', 'data\modules-5-8.js', 'data\agrofarma.js', 'data\quizzes.js', 'data\student-quizzes.js', 'data\flashcards.js')
foreach ($jf in $jsFiles) {
  $code = [System.IO.File]::ReadAllText((Join-Path $root $jf), [System.Text.Encoding]::UTF8)
  $parens = 0; $braces = 0; $brackets = 0
  $inStr = $false; $strChar = ''; $inLineCmt = $false; $inBlkCmt = $false; $escaped = $false
  $inRegex = $false; $inRegexClass = $false; $prevSig = [char]'{'
  for ($i = 0; $i -lt $code.Length; $i++) {
    $ch = $code[$i]
    $next = if ($i + 1 -lt $code.Length) { $code[$i + 1] } else { [char]0 }
    if ($inLineCmt) {
      if ($ch -eq "`n") { $inLineCmt = $false }
      continue
    }
    if ($inBlkCmt) {
      if ($ch -eq '*' -and $next -eq '/') { $inBlkCmt = $false; $i++ }
      continue
    }
    if ($inStr) {
      if ($escaped) { $escaped = $false; continue }
      if ($ch -eq '\') { $escaped = $true; continue }
      if ($ch -eq $strChar) { $inStr = $false; $prevSig = [char]'_' }
      continue
    }
    if ($inRegex) {
      if ($escaped) { $escaped = $false; continue }
      if ($ch -eq '\') { $escaped = $true; continue }
      if ($inRegexClass) {
        if ($ch -eq ']') { $inRegexClass = $false }
        continue
      }
      if ($ch -eq '[') { $inRegexClass = $true; continue }
      if ($ch -eq '/') { $inRegex = $false; $prevSig = [char]'_' }
      continue
    }
    if ($ch -eq '/' -and $next -eq '/') { $inLineCmt = $true; $i++; continue }
    if ($ch -eq '/' -and $next -eq '*') { $inBlkCmt = $true; $i++; continue }
    if ($ch -eq '/' -and ('=(,[:;!&|?{}~+-*%^<>'.IndexOf($prevSig) -ge 0)) {
      $inRegex = $true; $inRegexClass = $false; continue
    }
    if ($ch -eq "'" -or $ch -eq '"' -or $ch -eq '`') { $inStr = $true; $strChar = $ch; continue }
    if (-not [char]::IsWhiteSpace($ch)) { $prevSig = $ch }
    switch ($ch) {
      '(' { $parens++ }
      ')' { $parens-- }
      '{' { $braces++ }
      '}' { $braces-- }
      '[' { $brackets++ }
      ']' { $brackets-- }
    }
    if ($parens -lt 0 -or $braces -lt 0 -or $brackets -lt 0) {
      throw "Nevyvazena zatvorka v subore $jf na znaku $i"
    }
  }
  if ($inStr) { throw "Neukonceny retazec v subore $jf" }
  if ($inRegex) { throw "Neukonceny regex v subore $jf" }
  if ($parens -ne 0 -or $braces -ne 0 -or $brackets -ne 0) {
    throw "Nevyvazene zatvorky v subore $jf (parens=$parens, braces=$braces, brackets=$brackets)"
  }
}

Write-Host "Staticka validacia OK! Vsetkych $($requiredFiles.Count) suborov preslo kontrolou."
