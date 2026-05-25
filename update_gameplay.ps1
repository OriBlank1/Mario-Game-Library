$appJsPath = ".\app.js"
$appContent = Get-Content $appJsPath -Raw

$blockRegex = '(?s)(\{\s*title:\s*"([^"]+)",[^{]*?\})'

$matches = [regex]::Matches($appContent, $blockRegex)
$replacements = @()

foreach ($match in $matches) {
    $fullBlock = $match.Groups[1].Value
    $title = $match.Groups[2].Value

    if ($fullBlock -match 'gameplayPics:') {
        Write-Host "Skipping $title, already has gameplay pics."
        continue
    }

    Write-Host "Fetching for $title..."
    $query = "$title nintendo wii switch ds gameplay screenshot"
    $url = "https://www.bing.com/images/async?q=$([uri]::EscapeDataString($query))"
    
    try {
        $html = Invoke-RestMethod -Uri $url -UserAgent "Mozilla/5.0"
        $imgMatches = [regex]::Matches($html, 'murl&quot;:&quot;(.*?)&quot;')
        
        $urls = @()
        foreach ($imgMatch in $imgMatches) {
            if ($urls.Count -lt 3) {
                $clean = $imgMatch.Groups[1].Value.Replace('&amp;', '&')
                $urls += $clean
            }
        }
        
        if ($urls.Count -ge 3) {
            $blockEndIndex = $fullBlock.LastIndexOf('}')
            $beforeBrace = $fullBlock.Substring(0, $blockEndIndex).TrimEnd()
            
            $url0 = $urls[0]
            $url1 = $urls[1]
            $url2 = $urls[2]
            
            $newProps = ",`n        gameplayPics: [`n            `"$url0`",`n            `"$url1`",`n            `"$url2`"`n        ]`n    }"
            $newBlock = $beforeBrace + $newProps
            
            $replacement = [PSCustomObject]@{
                Original = $fullBlock
                Updated = $newBlock
            }
            $replacements += $replacement
        } else {
            Write-Host "Failed to find 3 URLs for $title"
        }
    } catch {
        Write-Host "Error fetching $title"
    }
    
    Start-Sleep -Seconds 1
}

$madeChanges = $false
foreach ($rep in $replacements) {
    # Doing string literal replace to avoid regex collision in source code
    $appContent = $appContent.Replace($rep.Original, $rep.Updated)
    $madeChanges = $true
}

if ($madeChanges) {
    # Using UTF8 encoding to avoid breaking emojis/special characters if any
    [System.IO.File]::WriteAllText((Resolve-Path $appJsPath), $appContent, [System.Text.Encoding]::UTF8)
    Write-Host "Successfully updated app.js!"
} else {
    Write-Host "No updates were made."
}
