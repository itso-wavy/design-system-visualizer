# shadcn/ui Design System Visualizer

shadcn/ui의 CSS 변수를 실시간으로 수정하고 시각화할 수 있는 도구입니다.

## 기능

### 1. Brand Color 기반 팔레트 자동 생성
- 하나의 브랜드 컬러를 입력하면 전체 디자인 시스템 팔레트를 자동으로 생성합니다
- HEX (#RRGGBB) 또는 OKLCH (oklch(L C H)) 형식 지원
- 텍스트 입력과 컬러 피커 모두 사용 가능

### 2. 개별 변수 커스터마이징
- Advanced Customization 섹션에서 각 변수를 개별적으로 수정 가능
- 30개 이상의 CSS 변수 조절 가능
- 실시간 프리뷰로 즉시 결과 확인

### 3. 실시간 컴포넌트 프리뷰
- Button (default, secondary, destructive, outline, ghost)
- Form Elements (Input, Checkbox, Toggle, Radio, Select)
- Card, Navbar, Badge, Alert
- Progress, Skeleton, Context Menu, Tooltip, Sidebar

### 4. CSS 파일 내보내기
- 커스터마이징한 변수를 `custom.css` 파일로 저장
- shadcn/ui 프로젝트에 바로 적용 가능

## 사용 방법

### 1. 실행
```bash
# 브라우저에서 index.html 열기
open index.html
# 또는 Live Server 사용
```

### 2. 팔레트 생성
1. 좌측 "Primary Brand Color" 입력란에 브랜드 컬러 입력
2. "Generate Palette" 버튼 클릭
3. 모든 변수가 자동으로 생성되고 프리뷰에 반영됨

### 3. 개별 수정
1. "Advanced Customization" 섹션 펼치기
2. 원하는 변수 개별적으로 수정
3. 실시간으로 프리뷰에 반영됨

### 4. CSS 저장
1. "Export CSS" 버튼 클릭
2. `custom.css` 파일 다운로드
3. shadcn/ui 프로젝트의 `globals.css`에 적용

## 조절 가능한 변수

### Foundation Layer
- `--background`: 페이지 전체 배경색
- `--foreground`: 기본 텍스트 색상
- `--border`: 기본 보더 색상

### Container Layer
- `--card`, `--card-foreground`
- `--popover`, `--popover-foreground`

### Interactive Layer
- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--accent`, `--accent-foreground`
- `--destructive`, `--destructive-foreground`

### Form Layer
- `--input`: 입력 필드 배경/보더
- `--ring`: 포커스 링

### Supporting Layer
- `--muted`: 비활성/배경 색상
- `--muted-foreground`: 힌트/라벨 텍스트

### Sidebar Layer (8개 변수)
- `--sidebar`, `--sidebar-foreground`
- `--sidebar-primary`, `--sidebar-primary-foreground`
- `--sidebar-accent`, `--sidebar-accent-foreground`
- `--sidebar-border`, `--sidebar-ring`

### Chart Layer
- `--chart-1` ~ `--chart-5`

### Border Radius
- `--radius`: 기본 border-radius (예: 0.875rem)

## 프로젝트 구조

```
design-system-visualizer/
├── index.html              # 메인 HTML 파일
├── css/
│   └── styles.css         # 스타일시트 (shadcn/ui 컴포넌트 스타일 포함)
├── js/
│   ├── app.js             # 메인 애플리케이션 로직
│   ├── color-utils.js     # 색상 변환 유틸리티 (HEX ↔ OKLCH)
│   ├── palette-generator.js # 팔레트 자동 생성 로직
│   ├── components.js      # 프리뷰 컴포넌트 HTML 생성
│   └── export.js          # CSS 파일 내보내기 기능
└── README.md
```

## 색상 입력 형식

### HEX 형식
```
#3B82F6
#ff0000
```

### OKLCH 형식
```
oklch(0.69 0.12 230)
oklch(0.77 0.16 70)
```

- **L (Lightness)**: 0~1 (명도)
- **C (Chroma)**: 0~0.4 (채도)
- **H (Hue)**: 0~360 (색상)

## 팁

1. **일관된 브랜드 아이덴티티**: 브랜드 컬러 하나만 입력하면 조화로운 팔레트가 자동 생성됩니다
2. **미세 조정**: Advanced Customization에서 특정 변수만 개별 수정 가능
3. **리셋 기능**: "Reset to Default" 버튼으로 shadcn/ui 기본값으로 복원
4. **실시간 확인**: 모든 변경사항은 즉시 프리뷰에 반영됩니다

## 브라우저 호환성

- Chrome (권장)
- Edge
- Firefox
- Safari

## 라이선스

MIT License
