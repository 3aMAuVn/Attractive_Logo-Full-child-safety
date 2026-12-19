"""Run: python _tools/vic-schools.py path/to/download.csv
Source: State of Victoria (Department of Education), School Locations 2026
https://discover.data.vic.gov.au/dataset/school-locations-2026
https://content.vic.gov.au/DE-School-Locations%20-2026
CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
Filtered to open Victorian schools and combined physical address fields.
"""
import csv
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
    schools.append(dict(name=name, address=f"{street}, {suburb} VIC {postcode}",
                        suburb=suburb, postcode=postcode))
if not schools:
    raise ValueError("No open Victorian schools found")
schools.sort(key=lambda s: (s["name"].casefold(), s["address"]))
out = Path(__file__).resolve().parents[1] / "assets/data/vic-schools.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(schools, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(schools), "schools,", out.stat().st_size, "bytes")
