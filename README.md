### Stack

- HTML : 시맨틱 마크업 기반으로 화면 구성.
- Javascript : 프레임워크 사용 없이 JavaScript로 동적 UI와 인터랙션 구현.
- Tailwind CSS : 유틸리티 조합과 @apply를 병행해 공통 스타일을 구조적으로 관리.
- NPM : Tailwind CSS를 npm으로 사용해 @apply 등으로 유지보수성 강화.

### Features

- Admin page UI : 관리자 화면 구성, 실제 서비스 환경 고려 설계.
- Responsive UI : Desktop / Tablet / Mobile 환경 대응 위한 반응형 레이아웃 구현.
- Sidebar 2-Depth Toggle Menu : 2-Depth 구조 사이드바 메뉴 구현. CSS Grid 적용, scrollHeight 계산 없이 클래스 토클만으로 구현.

### Architecture & Structure

- @theme, @base, @layer, @apply를 활용해 공통 스타일과 컴포넌트 스타일을 분리.
- CSS Grid를 사용해 사이드바와 콘텐츠 영역을 구성, 동적 높이 변화로 인한 레이아웃 깨짐 이슈 해결.

### Focused

- Tailwind CSS를 단순 유틸리티 나열이 아닌, @theme / @base / @layer / @apply 기반으로 구조화해 실사용 관점의 유지보수성과 확장성을 고려.
- Javascript 의존도를 줄이고, 레이아웃과 상태 표현을 CSS(Grid, class toggle)로 해결하는 데 집중.
- 디자인 변경이나 기능 확장 시 클래스 수정 범위를 최소화하는 방향으로 스타일 구조를 설계.
