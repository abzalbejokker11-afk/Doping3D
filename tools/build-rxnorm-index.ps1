param(
  [string]$OutputPath = (Join-Path $PSScriptRoot '../js/rxnorm-index.json')
)
$ErrorActionPreference = 'Stop'
$entries = [System.Collections.Generic.List[object]]::new()
foreach ($type in @('IN', 'BN')) {
  $uri = 'https://rxnav.nlm.nih.gov/REST/allconcepts.json?tty=' + $type
  $response = Invoke-RestMethod -Uri $uri -TimeoutSec 120
  if (-not $response.minConceptGroup.minConcept) {
    throw "RxNorm did not return the expected $type records."
  }
  foreach ($concept in $response.minConceptGroup.minConcept) {
    if ($concept.rxcui -and $concept.name) {
      $entries.Add(@([string]$concept.name, [string]$concept.rxcui, $type))
    }
  }
}
if ($entries.Count -eq 0) { throw 'The RxNorm index is empty.' }
$document = [ordered]@{
  source = 'https://rxnav.nlm.nih.gov/REST/allconcepts.json'
  documentation = 'https://lhncbc.nlm.nih.gov/RxNav/APIs/RxNormAPIs.html'
  retrievedAt = [DateTime]::UtcNow.ToString('o')
  entries = $entries.ToArray()
}
$json = ConvertTo-Json -InputObject $document -Depth 5 -Compress
$target = [System.IO.Path]::GetFullPath($OutputPath)
[System.IO.File]::WriteAllText($target, $json, [System.Text.UTF8Encoding]::new($false))
Write-Output ("Saved {0} RxNorm entries to {1}" -f $entries.Count, $target)
