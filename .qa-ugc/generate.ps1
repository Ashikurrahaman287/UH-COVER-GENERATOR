$ErrorActionPreference = 'Stop'
$root = Resolve-Path '..'
$priority = @{
  'East West University' = @{ id='ewu'; short='EWU'; aliases=@('EWU','East-West University') }
  'BRAC University' = @{ id='bracu'; short='BRACU'; aliases=@('BRACU','BRAC') }
  'North South University' = @{ id='nsu'; short='NSU'; aliases=@('NSU') }
  'American International University-Bangladesh' = @{ id='aiub'; short='AIUB'; aliases=@('AIUB','American International University Bangladesh') }
  'Independent University, Bangladesh' = @{ id='iub'; short='IUB'; aliases=@('IUB','Independent University Bangladesh') }
  'United International University' = @{ id='uiu'; short='UIU'; aliases=@('UIU','United International University Bangladesh') }
  'University of Dhaka' = @{ id='du'; short='DU'; aliases=@('DU','Dhaka University') }
  'Bangladesh University of Professionals' = @{ id='bup'; short='BUP'; aliases=@('BUP','Bangladesh University of Professionals') }
  'Jahangirnagar University' = @{ id='ju'; short='JU'; aliases=@('JU','Jahangir Nagar University') }
  'Jagannath University' = @{ id='jnu'; short='JNU'; aliases=@('JNU','Jagannath University Bangladesh') }
}
function q([string]$v) { '"' + $v.Replace('\','\\').Replace('"','\"') + '"' }
function slug([string]$v) { $s=[regex]::Replace($v.ToLowerInvariant(),'[^a-z0-9]+','-').Trim('-'); return $s }
$records=@()
foreach($category in @('public','private','international')) {
  $source = switch($category){ public {'http://www.ugc-universities.gov.bd/public-universities'} private {'http://www.ugc-universities.gov.bd/private-universities'} international {'http://www.ugc-universities.gov.bd/international-universities'} }
  foreach($row in Import-Csv "$PSScriptRoot\$category.csv") {
    $name=$row.name.Trim()
    $p=$null
    foreach($pn in $priority.Keys){ if($pn.ToLowerInvariant() -eq $name.ToLowerInvariant()){$p=$priority[$pn];break}}
    $id=if($p){$p.id}else{"ugc-$category-$(slug $name)"}
    $short=if($p){$p.short}else{$null}
    $aliases=if($p){$p.aliases}else{@()}
    $website=$row.website.Trim()
    if($website -match '^https?://\s*$' -or [string]::IsNullOrWhiteSpace($website)){ $website=$null }
    if($website){ $website=$website -replace '\s','' }
    $records += [pscustomobject]@{id=$id;name=$name;short=$short;category=$category;type=$category;website=$website;source=$source;aliases=$aliases}
  }
}
$lines=@()
$lines += 'export type UniversityType = "public" | "private" | "international";'
$lines += 'export type UniversityCategory = "public" | "private" | "international";'
$lines += 'export type UniversityStatus = "active" | "coming-soon";'
$lines += 'export type UniversityTemplateStatus = "available" | "coming-soon";'
$lines += 'export type UniversityOptionKind = "university" | "universal" | "other";'
$lines += 'export type University = {'
$lines += '  id: string;'
$lines += '  name: string;'
$lines += '  shortName?: string;'
$lines += '  kind: UniversityOptionKind;'
$lines += '  category?: UniversityCategory;'
$lines += '  type?: UniversityType;'
$lines += '  website?: string;'
$lines += '  officialWebsite?: string;'
$lines += '  location?: string;'
$lines += '  sourceUrl: string;'
$lines += '  verifiedAt: string;'
$lines += '  status: UniversityStatus;'
$lines += '  templateStatus: UniversityTemplateStatus;'
$lines += '  aliases: string[];'
$lines += '  displayOrder: number;'
$lines += '};'
$lines += 'export const universities: University[] = ['
$i=1
foreach($r in $records){
  $shortField=if($r.short){"shortName: $(q $r.short),"}else{"}
  $websiteField=if($r.website){"website: $(q $r.website), officialWebsite: $(q $r.website),"}else{"website: undefined, officialWebsite: undefined,"}
  $aliases='[' + (($r.aliases | ForEach-Object {(q $_)}) -join ', ') + ']'
  $template=if($priority.Values.id -contains $r.id){'available'}else{'coming-soon'}
  $lines += '  {'
  $lines += '    id: ' + (q $r.id) + ', name: ' + (q $r.name) + ', ' + $shortField + 'kind: "university", category: "' + $r.category + '", type: "' + $r.type + '", ' + $websiteField + ' location: undefined, sourceUrl: ' + (q $r.source) + ', verifiedAt: "2026-12-17", status: "active", templateStatus: "' + $template + '", aliases: ' + $aliases + ', displayOrder: ' + $i + ','
  $lines += '  },'
  $i++
}
  $lines += '  { id: "universal", name: "Universal", shortName: "UH", kind: "universal", sourceUrl: "", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: ["Universal Template", "General Template", "Any University"], displayOrder: ' + $i + ' },'
  $i++
  $lines += '  { id: "other", name: "Other University", shortName: "Other", kind: "other", sourceUrl: "", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: ["Other Institution", "Another University", "Not listed"], displayOrder: ' + $i + ' },'
$lines += '];'
$lines += @'
export function normalizeUniversitySearch(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function searchUniversities(query: string): University[] {
  const normalizedQuery = normalizeUniversitySearch(query);
  if (!normalizedQuery) return universities;
  return universities.filter((university) => {
    const searchableValues = [university.name, university.shortName ?? ", ...university.aliases].map(normalizeUniversitySearch);
    return searchableValues.some((value) => value.includes(normalizedQuery));
  });
}

export function getUniversityById(id: string): University | undefined {
  return universities.find((university) => university.id === id);
}
'@
Set-Content -Path 'E:\UNDERGRADUATE HUB\UH-COVER\UH-COVER-GENERATOR\lib\universities.ts' -Value ($lines -join "`n") -Encoding UTF8


