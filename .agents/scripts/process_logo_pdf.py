from pathlib import Path
import fitz
from PIL import Image

pdf_path = Path("attached_assets/DESERT_HAWK_LOGO_WHITE_1788451866522.pdf")
output_dir = Path(".agents/outputs")
output_dir.mkdir(parents=True, exist_ok=True)
asset_path = Path("artifacts/desert-hawk-gym/src/assets/images/desert-hawk-logo-white.png")
asset_path.parent.mkdir(parents=True, exist_ok=True)

document = fitz.open(pdf_path)
print(f"pages={document.page_count}")

for page_number, page in enumerate(document, start=1):
    print(f"page={page_number} size={page.rect.width}x{page.rect.height} images={len(page.get_images(full=True))}")
    rendered = page.get_pixmap(matrix=fitz.Matrix(3, 3), alpha=False)
    rendered.save(output_dir / f"logo-page-{page_number}.png")

    image = Image.frombytes("RGB", (rendered.width, rendered.height), rendered.samples).convert("RGBA")
    pixels = image.load()
    visible_pixels = [
        (x, y)
        for y in range(image.height)
        for x in range(image.width)
        if max(pixels[x, y][:3]) > 20
    ]
    bbox = (
        min(x for x, y in visible_pixels),
        min(y for x, y in visible_pixels),
        max(x for x, y in visible_pixels) + 1,
        max(y for x, y in visible_pixels) + 1,
    )
    for y in range(image.height):
        for x in range(image.width):
            r, g, b, _ = pixels[x, y]
            if max(r, g, b) <= 20:
                pixels[x, y] = (0, 0, 0, 0)
    cropped = image.crop(bbox)
    cropped.save(asset_path, optimize=True)
    print(f"logo_asset={asset_path} size={cropped.width}x{cropped.height}")

    for image_number, image_info in enumerate(page.get_images(full=True), start=1):
        xref = image_info[0]
        extracted = document.extract_image(xref)
        extension = extracted["ext"]
        output_path = output_dir / f"logo-embedded-{page_number}-{image_number}.{extension}"
        output_path.write_bytes(extracted["image"])
        print(f"embedded={output_path} size={extracted['width']}x{extracted['height']} format={extension}")