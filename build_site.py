"""Build the static production site and optimise the three home service images."""
from pathlib import Path
from shutil import copytree, copy2, rmtree
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent
out = root / "dist"
if out.exists():
    rmtree(out)
out.mkdir()
for name in ("assets", "amarracao-amorosa", "consultas-espirituais", "trabalhos-espirituais", "privacidade"):
    copytree(root / name, out / name)
for name in ("index.html", "robots.txt", "sitemap.xml", "_headers", "_redirects", "404.html"):
    if (root / name).is_file():
        copy2(root / name, out / name)
images = {
    "F58989D5-5FF0-43EF-AED9-4E20DDBEC012.webp": "home-amarracao",
    "22074DBC-E259-45FA-B082-C38A6F1AEA35.webp": "home-consultas",
    "13260A8C-A249-4D10-A754-AA22EB6A8DB1.png": "home-trabalhos",
}
home = out / "index.html"
html = home.read_text(encoding="utf-8")
before = after = 0
for original, stem in images.items():
    source = root / "assets" / original
    with Image.open(source) as raw:
        image = ImageOps.exif_transpose(raw).convert("RGB")
        image.thumbnail((960, 960), Image.Resampling.LANCZOS)
        large = out / "assets" / (stem + "-960.webp")
        image.save(large, "WEBP", quality=82, method=6)
        small_image = image.copy()
        small_image.thumbnail((480, 480), Image.Resampling.LANCZOS)
        small = out / "assets" / (stem + "-480.webp")
        small_image.save(small, "WEBP", quality=82, method=6)
        old = 'src="./assets/' + original + '"'
        assert html.count(old) == 1, "Unexpected image reference: " + original
        new = ('src="./assets/' + large.name + '" srcset="./assets/' + small.name
               + ' ' + str(small_image.width) + 'w, ./assets/' + large.name + ' '
               + str(image.width) + 'w" sizes="(max-width: 760px) 92vw, 33vw"')
        if small_image.width == image.width:
            new = 'src="./assets/' + large.name + '"'
        html = html.replace(old, new)
        before += source.stat().st_size
        after += large.stat().st_size
        print(f"{original}: {source.stat().st_size:,} -> {large.stat().st_size:,} bytes (mobile: {small.stat().st_size:,})")
home.write_text(html, encoding="utf-8")
assert after < before, "Image optimisation did not reduce total size"
print(f"Home images: {before:,} -> {after:,} bytes ({100*(1-after/before):.1f}% reduction)")
