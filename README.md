# appstdo-web

앱공방 웹사이트(https://appstdo.com). Astro로 만든 정적 사이트이고, `main`에 올리면 Netlify가 빌드해서 배포해요.

```bash
npm install      # Node 22.23.4 이상 (Netlify는 24)
npm run dev      # http://localhost:4321
npm run build    # dist/
```

## 새 게임이나 앱 더하기

1. `src/data/apps.json`에 항목 하나를 더해요. 순서가 화면 순서예요. `url`이 없으면 링크 없이 소개만 나와요.
2. 화면 그림을 780x1696 webp로 `public/phone/ko/<id>.webp`, `public/phone/en/<id>.webp`에 넣어요.
3. 공유 이미지 `public/og.png`, `public/og-en.png`에도 이름을 더해요.

글자색, 이름 크기, 줄바꿈, 저절로 넘어가는 순서는 `public/site.js`와 `src/styles/site.css`가 정해요.

## 그 밖의 파일

- `public/_redirects`: 옛 블로그 주소를 새 주소로 옮겨요
- `public/stats.js`: Google Analytics. appstdo.com에서만 켜져요. 모으는 정보가 바뀌면 `/privacy/`와 `/en/privacy/`도 고쳐요
- `src/pages/posts/`: 옛 글. 메뉴에는 없고 주소만 살려 뒀어요
