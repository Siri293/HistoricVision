import json
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

from src.metadata.extractor import MetadataExtractor
from src.metadata.ai_generator import AIGenerator
from src.metadata.validator import MetadataValidator
from src.metadata.formatter import MetadataFormatter

extractor = MetadataExtractor()
generator = AIGenerator()
validator = MetadataValidator()
formatter = MetadataFormatter()

raw_folder = PROJECT_ROOT / "knowledge" / "raw"

output = []

for file in raw_folder.glob("*.json"):

    print(f"Processing {file.name}")

    with open(file, encoding="utf8") as f:
        monument = json.load(f)

    extracted = extractor.extract(monument)

    ai = generator.generate(extracted)

    validated = validator.validate(extracted)

    final = formatter.format(validated, ai)

    output.append(final)

save = PROJECT_ROOT / "knowledge" / "cleaned" / "historicvision_metadata.json"

with open(save, "w", encoding="utf8") as f:

    json.dump(

        output,

        f,

        indent=4,

        ensure_ascii=False

    )

print()

print("=" * 60)

print("Metadata Generation Completed")

print("Generated:", len(output))

print("=" * 60)