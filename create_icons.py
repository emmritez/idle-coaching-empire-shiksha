from PIL import Image, ImageOps

logo_path = "assets/logo/shiksha-logo.jpg"

img = Image.open(logo_path).convert("RGB")

for size in (192, 512):
    icon = ImageOps.fit(
        img,
        (size, size),
        method=Image.Resampling.LANCZOS,
        centering=(0.5, 0.5)
    )

    icon.save(f"assets/icons/icon-{size}.png", "PNG")

print("SHIKSHA APP ICONS CREATED SUCCESSFULLY!")