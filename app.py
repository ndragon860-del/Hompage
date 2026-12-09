"""Render the personal website and its local assets in Streamlit."""

from base64 import b64encode
from pathlib import Path

import streamlit as st

WEBSITE = Path(__file__).resolve().parent / "website"
ASSETS = WEBSITE / "assets"


def asset_url(filename: str, media_type: str) -> str:
    encoded = b64encode((ASSETS / filename).read_bytes()).decode("ascii")
    return f"data:{media_type};base64,{encoded}"


def website_document() -> str:
    document = (WEBSITE / "index.html").read_text(encoding="utf-8")
    stylesheet = (ASSETS / "site.css").read_text(encoding="utf-8")
    script = (ASSETS / "site.js").read_text(encoding="utf-8")

    for filename in ("noto-korean.woff", "noto-korean-bold.woff"):
        stylesheet = stylesheet.replace(
            f'url("{filename}")',
            f'url("{asset_url(filename, "font/woff")}")',
        )

    return (
        document.replace(
            '<link rel="stylesheet" href="assets/site.css">',
            f"<style>{stylesheet}</style>",
        )
        .replace('<script src="assets/site.js" defer></script>', "")
        .replace("</body>", f"<script>{script}</script>\n</body>")
        .replace("assets/mark.png", asset_url("mark.png", "image/png"))
        .replace("assets/busan-coast.webp", asset_url("busan-coast.webp", "image/webp"))
    )


st.set_page_config(
    page_title="김남용 | 연구에서 시장으로",
    page_icon=str(ASSETS / "mark.png"),
    layout="wide",
)
st.html(
    """
    <style>
    [data-testid="stHeader"] { display: none; }
    [data-testid="stMainBlockContainer"] { max-width: none; padding: 0; }
    [data-testid="stIFrame"] { display: block; }
    </style>
    """
)
st.iframe(website_document(), height="content", alt="김남용 · Namyong Kim")
