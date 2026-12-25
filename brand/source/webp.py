"""Join the frames render.mjs drew into banner.webp, and keep one finished form as the still."""
import json
import pathlib
import sys

from PIL import Image

frames = json.loads(pathlib.Path(sys.argv[1], "list.json").read_text())
brand = pathlib.Path(__file__).resolve().parent.parent
images = [Image.open(f).convert("RGBA") for f, _, _ in frames]
images[0].save(brand / "banner.webp", save_all=True, append_images=images[1:], loop=0,
               duration=[ticks * 115 for _, ticks, _ in frames], quality=82, method=3, allow_mixed=True)
# The still is the finished bug report, the last frame of the second scene.
Image.open([f for f, _, scene in frames if scene == 1][-1]).save(brand / "banner.png")
