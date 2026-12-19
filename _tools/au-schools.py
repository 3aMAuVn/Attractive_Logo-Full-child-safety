"""Run: python _tools/au-schools.py vic-schools.csv nsw.csv aec.csv location.xlsx [aec29581.csv aec27966.csv]
Audit only: School Location 2026 from https://www.acara.edu.au/contact-us/acara-data-access
Optional AEC files: replace 31496 in both URL positions with 29581 or 27966.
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
        if None in row or None in row.values():
            continue  # Skip malformed venue rows with shifted columns
        yield {k: " ".join((v or "").split()) for k, v in row.items()}

# Use the national register only for validation. No register rows are exported.
import zipfile
import xml.etree.ElementTree as ET

def school_key(name, state, postcode):
    return (state, re.sub(r"[^a-z0-9]", "", name.casefold()), postcode.zfill(4))

def sector_index(path):
    with zipfile.ZipFile(path) as book:
        strings = ["".join(si.itertext()) for si in ET.fromstring(book.read("xl/sharedStrings.xml"))]
        index = {}
        with book.open("xl/worksheets/sheet2.xml") as xml:
            for _, row in ET.iterparse(xml):
                if not row.tag.endswith("}row"):
                    continue
                values = {}
                for cell in row:
                    value = cell.findtext("{*}v")
                    if value:
                        values[cell.get("r")[0]] = strings[int(value)] if cell.get("t") == "s" else value
                if row.get("r") == "1":
                    if [values[k] for k in "FHIJ"] != ["School Name","State","Postcode","School Sector"]:
                        raise ValueError("Check ACARA location workbook columns")
                elif all(k in values for k in "FHIJ"):
                    index[school_key(values["F"],values["H"],values["I"])] = values["J"]
                row.clear()
    return index

sectors = sector_index(sys.argv[4])
seen = {school_key(s["name"],s["state"],s["postcode"]) for s in schools}
def add(name, street, suburb, state, postcode):
    if not (name and street and suburb and re.fullmatch(r"\d{4}", postcode)):
        return
    key = school_key(name, state, postcode)
    if key in seen:
        return
    seen.add(key)
    schools.append(dict(name=name, address=f"{street}, {suburb} {state} {postcode}",
                        suburb=suburb, state=state, postcode=postcode))

# Physical campus address confirmed at https://pac.edu.au/contact/
add("Prince Alfred College", "23 Dequetteville Terrace", "Kent Town", "SA", "5067")

for row in records(sys.argv[2]):
    add(row["School_name"], row["Street"], row["Town_suburb"].title(), "NSW", row["Postcode"])
for path in [sys.argv[3], *sys.argv[5:]]:
    for row in records(path, 1):
        state = row["PremisesStateAb"]
        if state not in {"QLD","WA","SA","TAS","ACT","NT","NSW"}:
            continue
        name = row["PremisesNm"]
        if not re.search(r"\b(school|college)\b", name, re.I) or re.search(r"\b(former|old|pre[- ]?school|closed)\b",name,re.I):
            continue
        name = re.sub(r" (?:- )?(?:hall|gymnasium|gym|auditorium)$","",name,flags=re.I)
        if state == "NSW" and re.search(r"\b(public|high) school\b",name,re.I) and school_key(name,state,row["PremisesPostCode"]) not in sectors:
            continue
        # Older venues must match a current school.
        if path != sys.argv[3] and school_key(name,state,row["PremisesPostCode"]) not in sectors:
            continue
        street = ", ".join(filter(None,[row[f"PremisesAddress{i}"] for i in (1,2,3)]))
        add(name, street, row["PremisesSuburb"].title(), state, row["PremisesPostCode"])
coverage = Counter((key[0], sectors[key]) for key in seen if key in sectors)
for state in "VIC NSW QLD WA SA TAS ACT NT".split():
    totals = [coverage[state, sector] for sector in ("Government", "Catholic", "Independent")]
    print(state, totals)
    if not all(totals):
        raise ValueError(f"Missing sector in {state}")
pac = [s["address"] for s in schools if s["name"] == "Prince Alfred College"]
if pac != ["23 Dequetteville Terrace, Kent Town SA 5067"]:
    raise ValueError("Check Prince Alfred College address")
counts = Counter(s["state"] for s in schools)
print(counts)
if set(counts) != set("VIC NSW QLD WA SA TAS ACT NT".split()):
    raise ValueError("Missing state or territory")
schools.sort(key=lambda s: (s["name"].casefold(), s["address"]))
out = Path(__file__).resolve().parents[1] / "assets/data/au-schools.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(schools, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(schools), "schools,", out.stat().st_size, "bytes")
