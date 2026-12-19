"""Run: python _tools/au-schools.py vic-schools.csv nsw.csv aec.csv
NSW Department of Education CESE master dataset (CC BY): https://data.nsw.gov.au/data/dataset/78c10ea3-8d04-4c9c-b255-bbf8547e37e7/resource/3e6d5f6a-055c-440d-a690-fc0537c31095/download/master_dataset.csv
Commonwealth of Australia (AEC), 2025 polling places (CC BY 4.0): https://results.aec.gov.au/31496/Website/Downloads/GeneralPollingPlacesDownload-31496.csv
Only school venues, not a comprehensive directory. Addresses may be venue entrances.
Source: State of Victoria (Department of Education), School Locations 2026
https://discover.data.vic.gov.au/dataset/school-locations-2026
https://content.vic.gov.au/DE-School-Locations%20-2026
CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
Filtered to open Victorian schools and combined physical address fields.
"""
import csv, re
from collections import Counter
import io
import json
from pathlib import Path
import sys

raw = Path(sys.argv[1]).read_bytes()
try:
    text = raw.decode("utf-8-sig")
except UnicodeDecodeError:
    text = raw.decode("cp1252")

schools = []
for record in csv.DictReader(io.StringIO(text)):
    def field(key):
        return " ".join(record[key].split())

    if field("School_Status") != "O" or field("Address_State") != "VIC":
        continue
    name = field("School_Name")
    suburb = field("Address_Town")
    postcode = field("Address_Postcode")
    street = ", ".join(filter(None, (field("Address_Line_1"), field("Address_Line_2"))))
    if not (name and suburb and street and postcode.isdigit() and len(postcode) == 4):
        raise ValueError(f"Check address for {name}")
    schools.append(dict(state="VIC", name=name, address=f"{street}, {suburb} VIC {postcode}",
                        suburb=suburb, postcode=postcode))
if not schools:
    raise ValueError("No open Victorian schools found")
def records(path, skip=0):
    raw = Path(path).read_bytes()
    try:
        text = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = raw.decode("cp1252")
    stream = io.StringIO(text)
    for _ in range(skip):
        next(stream)
    for row in csv.DictReader(stream):
        yield {k: " ".join((v or "").split()) for k, v in row.items()}

seen = set()
def add(name, street, suburb, state, postcode):
    if not (name and street and suburb and re.fullmatch(r"\d{4}", postcode)):
        return
    key = (state, name.casefold(), postcode)
    if key in seen:
        return
    seen.add(key)
    schools.append(dict(name=name, address=f"{street}, {suburb} {state} {postcode}",
                        suburb=suburb, state=state, postcode=postcode))

for row in records(sys.argv[2]):
    add(row["School_name"], row["Street"], row["Town_suburb"].title(), "NSW", row["Postcode"])
for row in records(sys.argv[3], 1):
    state = row["PremisesStateAb"]
    if state not in {"QLD","WA","SA","TAS","ACT","NT","NSW"}:
        continue
    name = row["PremisesNm"]
    if not re.search(r"\b(school|college)\b", name, re.I) or re.search(r"\b(former|old|pre[- ]?school|closed)\b",name,re.I):
        continue
    if state == "NSW" and re.search(r"\b(public|high) school\b",name,re.I):
        continue
    name = re.sub(r" (?:- )?(?:hall|gymnasium|gym|auditorium)$","",name,flags=re.I)
    street = ", ".join(filter(None,[row[f"PremisesAddress{i}"] for i in (1,2,3)]))
    add(name, street, row["PremisesSuburb"].title(), state, row["PremisesPostCode"])
counts = Counter(s["state"] for s in schools)
print(counts)
if set(counts) != set("VIC NSW QLD WA SA TAS ACT NT".split()):
    raise ValueError("Missing state or territory")
schools.sort(key=lambda s: (s["name"].casefold(), s["address"]))
out = Path(__file__).resolve().parents[1] / "assets/data/au-schools.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(schools, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(schools), "schools,", out.stat().st_size, "bytes")
