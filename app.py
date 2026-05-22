from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components


st.set_page_config(
    page_title="페이지 사이 - 온라인 교환독서",
    page_icon="📖",
    layout="wide",
)

st.markdown(
    """
    <style>
      .block-container {
        padding-top: 0rem;
        padding-bottom: 0rem;
        padding-left: 0rem;
        padding-right: 0rem;
        max-width: 100%;
      }
      iframe {
        border: none;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

BASE_DIR = Path(__file__).resolve().parent

index_path = BASE_DIR / "index.html"
css_path = BASE_DIR / "style.css"
js_path = BASE_DIR / "app.js"


def read_file(path: Path) -> str:
    if not path.exists():
        st.error(f"`{path.name}` 파일이 없습니다. app.py와 같은 폴더에 넣어주세요.")
        st.stop()
    return path.read_text(encoding="utf-8")


html = read_file(index_path)
css = read_file(css_path)
js = read_file(js_path)

html = html.replace(
    '<link rel="stylesheet" href="style.css">',
    f"<style>\n{css}\n</style>",
)

html = html.replace(
    '<script src="app.js" defer></script>',
    f"<script>\n{js}\n</script>",
)

components.html(html, height=1400, scrolling=True)