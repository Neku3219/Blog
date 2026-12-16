# 내 블로그

공부하고 기록하는 곳. Jekyll과 GitHub Pages로 만든 블로그입니다.

- 사이트 주소: https://neku3219.github.io/Blog/
- 테마: [minima](https://github.com/jekyll/minima) + 매트릭스 배경

## 폴더 구조

```
Blog/
├── _config.yml            사이트 전체 설정 (제목, 언어, 테마, 플러그인)
├── index.md               메인 화면
├── _posts/                블로그 글 (연도-월-일-제목.md)
├── _includes/
│   └── head.html          모든 페이지의 <head> (테마 파일 대신 사용)
└── assets/
    ├── css/matrix.css     어두운 테마 색상
    └── js/matrix.js       매트릭스 배경 애니메이션
```

## 사이트가 만들어지는 과정

```
글 작성 → push → GitHub Pages가 Jekyll 실행 → HTML 생성 → 웹에 공개
```

저장소에는 원본만 있고, 변환된 HTML은 저장소에 저장되지 않습니다.

### Jekyll의 실행 순서

1. **설정 읽기**: `_config.yml`을 읽고 테마와 플러그인을 준비합니다.
2. **파일 읽기**: `_posts/`의 글과 `index.md`를 변환할 대상으로 등록합니다. front matter(파일 맨 위 `---` 사이의 설정)가 없는 CSS와 JS는 그대로 복사할 파일로 분류합니다.
3. **추가 페이지 생성**: `jekyll-feed`가 RSS 피드(`feed.xml`)를 추가합니다.
4. **변환**: 글과 페이지마다 아래 순서로 처리합니다.
   1. Liquid 문법(`{{ }}`, `{% %}`)을 실제 값으로 바꿉니다.
   2. 마크다운을 HTML로 바꿉니다.
   3. 레이아웃을 안쪽 틀부터 차례로 씌웁니다.
5. **저장**: 완성된 HTML을 쓰고 CSS와 JS를 복사합니다.

### 레이아웃이 씌워지는 순서

```
index.md    → home.html ─┐
                         ├→ default.html → 완성된 HTML
_posts/*.md → post.html ─┘       │
                                 └─ head.html, header.html, footer.html을 끼워 넣음
```

`head.html`만 이 저장소의 파일이고, 나머지 틀은 minima 테마에 들어 있습니다. 같은 이름의 파일이 저장소에 있으면 테마 파일보다 먼저 쓰입니다.

### 변환 결과

| 원본 | 주소 |
|---|---|
| `index.md` | `/Blog/` |
| `_posts/2026-12-13-first-post.md` | `/Blog/2026/12/13/first-post.html` |

### 브라우저에서 일어나는 일

`matrix.js`는 Jekyll이 아니라 방문자의 브라우저가 실행합니다. 화면 전체 크기의 캔버스를 만들어 본문 뒤에 매트릭스 배경을 그립니다. 운영체제에서 '동작 줄이기'를 켠 방문자에게는 검은 배경만 보입니다.

## 새 글 쓰기

1. `_posts/`에 `2026-12-17-my-post.md` 같은 형식으로 파일을 만듭니다.
2. 맨 위에 front matter를 적고 그 아래에 마크다운으로 글을 씁니다.

   ```markdown
   ---
   layout: post
   title: "글 제목"
   ---

   본문 내용
   ```

3. commit하고 push하면 빌드가 끝난 뒤 사이트에 반영됩니다.

## 출처

매트릭스 배경 원본: https://codepen.io/gnsp/pen/vYBQZJm
