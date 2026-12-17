$priority = @{
'East West University'= @{id='ewu'; short='EWU'; aliases=@('EWU','East-West University')};
'BRAC University'= @{id='bracu'; short='BRACU'; aliases=@('BRACU','BRAC')};
'North South University'= @{id='nsu'; short='NSU'; aliases=@('NSU')};
'American International University-Bangladesh'= @{id='aiub'; short='AIUB'; aliases=@('AIUB','American International University Bangladesh')};
'Independent University, Bangladesh'= @{id='iub'; short='IUB'; aliases=@('IUB','Independent University Bangladesh')};
'United International University'= @{id='uiu'; short='UIU'; aliases=@('UIU','United International University Bangladesh')};
'University of Dhaka'= @{id='du'; short='DU'; aliases=@('DU','Dhaka University')};
'Bangladesh University of Professionals'= @{id='bup'; short='BUP'; aliases=@('BUP','Bangladesh University of Professionals')};
'Jahangirnagar University'= @{id='ju'; short='JU'; aliases=@('JU','Jahangir Nagar University')};
'Jagannath University'= @{id='jnu'; short='JNU'; aliases=@('JNU','Jagannath University Bangladesh')};
}
function Quote([string]$v){ return '"' + $v.Replace('\','\\').Replace('"','\"') + '"' }
function Slug([string]$v){ return [regex]::Replace($v.ToLowerInvariant(),'[^a-z0-9]+','-').Trim('-') }
$records=@()
foreach($category in @('public','private','international')){
 $source=switch($category){'public'{'http://www.ugc-universities.gov.bd/public-universities'} 'private'{'http://www.ugc-universities.gov.bd/private-universities'} 'international'{'http://www.ugc-universities.gov.bd/international-universities'}}
 foreach($row in Import-Csv "$PSScriptRoot\$category.csv"){
  $name=$row.name.Trim(); $p=$null
  foreach($pn in $priority.Keys){if($pn.ToLowerInvariant() -eq $name.ToLowerInvariant()){ $p=$priority[$pn]; break }}
  $id=if($p){$p.id}else{"ugc-$category-$(Slug $name)"}; $short=if($p){$p.short}else{$null}; $aliases=if($p){$p.aliases}else{@()}
  $website=$row.website.Trim(); if([string]::IsNullOrWhiteSpace($website) -or $website -match '^https?://\s*$'){$website=$null}; if($website){$website=$website -replace '\s',''}
  $records += [pscustomobject]@{id=$id;name=$name;short=$short;category=$category;type=$category;website=$website;source=$source;aliases=$aliases}
 }
}
$lines=@('export type UniversityType = "public" | "private" | "international";','export type UniversityCategory = "public" | "private" | "international";','export type UniversityStatus = "active" | "coming-soon";','export type UniversityTemplateStatus = "available" | "coming-soon";','export type UniversityOptionKind = "university" | "universal" | "other";','export type University = {','  id: string;','  name: string;','  shortName?: string;','  kind: UniversityOptionKind;','  category?: UniversityCategory;','  type?: UniversityType;','  website?: string;','  officialWebsite?: string;','  location?: string;','  sourceUrl: string;','  verifiedAt: string;','  status: UniversityStatus;','  templateStatus: UniversityTemplateStatus;','  aliases: string[];','  displayOrder: number;','};','export const universities: University[] = [')
$i=1
foreach($r in $records){
 $shortField=if($r.short){'shortName: '+(Quote $r.short)+', '}else{''}; $websiteField=if($r.website){'website: '+(Quote $r.website)+', officialWebsite: '+(Quote $r.website)+', '}else{'website: undefined, officialWebsite: undefined, '}; $aliases='['+(($r.aliases|ForEach-Object{Quote $_}) -join ', ')+']'; $template=if($priority.Values.id -contains $r.id){'available'}else{'coming-soon'}
 $lines += '  {'
 $lines += '    id: '+(Quote $r.id)+', name: '+(Quote $r.name)+', '+$shortField+'kind: "university", category: "'+$r.category+'", type: "'+$r.type+'", '+$websiteField+'location: undefined, sourceUrl: '+(Quote $r.source)+', verifiedAt: "2026-12-17", status: "active", templateStatus: "'+$template+'", aliases: '+$aliases+', displayOrder: '+$i+','
 $lines += '  },'; $i++
}
$lines += '  { id: "universal", name: "Universal", shortName: "UH", kind: "universal", sourceUrl: "", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: ["Universal Template", "General Template", "Any University"], displayOrder: '+$i+' },'
$i++
$lines += '  { id: "other", name: "Other University", shortName: "Other", kind: "other", sourceUrl: "", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: ["Other Institution", "Another University", "Not listed"], displayOrder: '+$i+' },'
$lines += '];'
$lines += 'export function normalizeUniversitySearch(value: string): string { return value.trim().toLowerCase().replace(/\s+/g, " "); }'
$lines += 'export function searchUniversities(query: string): University[] { const normalizedQuery = normalizeUniversitySearch(query); if (!normalizedQuery) return universities; return universities.filter((university) => [university.name, university.shortName ?? "", ...university.aliases].map(normalizeUniversitySearch).some((value) => value.includes(normalizedQuery))); }'
$lines += 'export function getUniversityById(id: string): University | undefined { return universities.find((university) => university.id === id); }'
Set-Content -Path 'E:\UNDERGRADUATE HUB\UH-COVER\UH-COVER-GENERATOR\lib\universities.ts' -Value ($lines -join "`n") -Encoding UTF8
