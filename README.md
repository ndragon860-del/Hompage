# 김남용 | 연구에서 시장으로

대학 기술창업, 딥테크 초기투자, 글로벌 협업을 소개하는 개인 웹사이트입니다. 한·영 전환, 대표 프로젝트, 유형별 미팅 질문과 복사 기능을 제공합니다.

## Streamlit Community Cloud 배포

새 앱을 만들고 아래 값을 입력합니다.

| 항목 | 입력값 |
| --- | --- |
| Repository | `ndragon860-del/Hompage` |
| Branch | `main` |
| Main file path | `app.py` |

[Streamlit Community Cloud](https://share.streamlit.io/)에서 배포할 수 있습니다.

## 로컬에서 실행

Python 3.12 환경의 저장소 루트에서 실행합니다.

```sh
python -m pip install -r requirements.txt
python -m streamlit run app.py
```

사이트 문구와 구성은 `website/index.html`, 디자인은 `website/assets/site.css`, 언어 전환과 미팅 노트 동작은 `website/assets/site.js`에서 수정할 수 있습니다. 부산 해안 이미지는 생성 이미지이며, 한국어 글꼴의 라이선스는 `website/assets/noto-license.txt`에 있습니다.
