# react 설치 관련
[관련 docs](https://ko.react.dev/learn/build-a-react-app-from-scratch)

react란? 컴포넌트 단위로 ui 나타내는 JS 라이브러리

- Next.js 시작화면
  - `src/app/layout.tsx` (공통): <html>, <body> 태그가 들어있고, 모든 페이지에 공통으로 보일 header나 footer을 넣는 곳
  - `src/app/page.tsx` (실제 시작 화면): layout.tsx 안의 {children} 자리에 끼워 넣어지는 메인 페이지
  - 폴더 이름이 URL 주소




## 빌드 툴
- 빌드 툴: vite, parcel, rsbuild
- 소스 코드 패키징 및 실행, 로컬 개발 서버, 서버 배포 등의 빌드 명령어 제공

## 일반적인 applicaation 패턴
- 라우팅
    - determines what content or pages to display when a user visits a particular URL
    -  defined based on code || component folder || file structure
    - need to handle nested routes, route parameters, and query parameters
- data fetching
    - Network Request Waterfall 주의 → SOL: pre-fetching for 빠른 로딩
    - react query, SWR, RTK Query 많이 사용 (GraphQL API에는 Apollo, Relay...)
- code splitting: 빌드 도구별로 splitting 지침 다름
- 성능 향상
    - 빌드 도구는 SPA(single page app)만 지원
    - 따라서 렌더링 패턴 구현 필요
    - SSR(server side rendering) / SSG(static site generate) / RSC(react server component)

# UI 표현하기
## 컴포넌트
- reusable UI elements
- JavaScript function that you can sprinkle with markup
```javasctip
export default function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/MK3eW3Am.jpg"
      alt="Katherine Johnson"
    />
  )
}
```
### how to build a component
- `export default`: standard JS syntax
- 함수명은 무조건 대문자로 시작: JSX 문법 해석방식 때문
    - 소문자로 시작: 리액트는 HTML 태그로 인식함
    - 대문자로 시작해야 리액트 컴포넌트로 인식하고 함수 호출함
- 함수 안에 함수 정의X
- JSX: js 확장한 문법
```javascript
function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  );
}

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}
```

## JSX
- return a single root element
    - JSX는 일반 js 객체로 반환됨.
    - 하나의 함수에서 2개 이상의 객체 반환할 수 없기 때문에 jsx 태그 하나로 감싸야함
- 명시적으로 close all the tags
    - <li>oranges (X)
    - <li>oranges</li> (O)
    - <br> (X) <br/> (O)
- 무조건 camelCase & JS의 변수명 제한 따르기 (class 안되고 className)

```javascript
export default function TodoList() {
  return (
    <>
      <h1>Hedy Lamarr's Todos</h1>
      <img
        src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        className="photo"
      />
      <ul>
        <li>Invent new traffic lights</li>
        <li>Rehearse a movie scene</li>
        <li>Improve the spectrum technology</li>
      </ul>
    </>
  );
}

```

## Passing Props to a Component

**- Props란? the information that you pass to a JSX tag**
- className, src, alt, width, and height

### Passing props to a component
- it can pass any props to your own components
```javascript
//destructing
function Avatar({ person, size }) {
  // ...
}


function Avatar(props) {
  let person = props.person;
  let size = props.size;
  // ...
}
```
- props 사용하면 parent와 child component 독립적으로 생각할 수 있음 
- jsx spread syntax: props 다 나열 안해도 됨
- ### How to pass some JSX to a component
- `children` prop:the parent component will receive that content in a prop called children
  - It doesn’t need to “know” what’s being rendered inside of it
  - container component 만들 때 유용함

### 기타
- 자식 component는 부모에게서 props를 다르게 receives 할 수 있음
  - parent는 state를 사용하기 때문
  - 즉 props는 항상 고정되어 있지 않다
  - but props are immutable → component가 props 변경하기 위해서는 부모에게 요청을 해야 됨.
  - 결론: don't change props


## rendering Lists
- 요약
  - `map()`: 배열을 component로 렌더링
  - `filter()`
  - [관련 docs](https://react.dev/learn/rendering-lists)
  - - js의 화살표 함수 복습하기
### `map()`
1. Map the `people` members into a new array of JSX nodes, `listItems`:
2. Return `listItems` from your component wrapped in a `<ul>`

```javascript
const people = [
  'Creola Katherine Johnson: mathematician',
  'Mario José Molina-Pasquel Henríquez: chemist',
  'Mohammad Abdus Salam: physicist',
  'Percy Lavon Julian: chemist',
  'Subrahmanyan Chandrasekhar: astrophysicist'
];

export default function List() {
  const listItems = people.map(person =>
    <li>{person}</li>
  );
  return <ul>{listItems}</ul>;
}
```
### `filter()`
- 필터링 결과인 새로운 배열 생성 후 mapping
```javascript
export default function List() {
  const chemists = people.filter(person =>
    person.profession === 'chemist'
  );
  const listItems = chemists.map(person =>
    <li>
      <img
        src={getImageUrl(person)}
        alt={person.name}
      />
      <p>
        <b>{person.name}:</b>
        {' ' + person.profession + ' '}
        known for {person.accomplishment}
      </p>
    </li>
  );
  return <ul>{listItems}</ul>;
}
```
### key
- JSX elements directly inside a map() call always need keys
- 각 컴포넌트가 어떤 배열 항목에 해당하는지 알려줌
- sort이나 delete, update 등의 재정렬로 위치가 변경되더라도 해당 항목 unique하게 식별 가능
- data 안에 `id` 등으로 key 표현하기
- components won’t receive key as a prop

```javascript
export default function List() {
  const listItems = people.map(person =>
    <li key={person.id}>
      <img
        src={getImageUrl(person)}
        alt={person.name}
      />
      <p>
        <b>{person.name}:</b>
        {' ' + person.profession + ' '}
        known for {person.accomplishment}
      </p>
    </li>
  );
  return (
    <article>
      <h1>Scientists</h1>
      <ul>{listItems}</ul>
    </article>
  );
}
```

## conditional rendering
```javascript
function Item({ name, isPacked }) {
  if (isPacked) {
    return <li className="item">{name} ✅</li>;
  }
  return <li className="item">{name}</li>;
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          isPacked={true}
          name="Space suit"
        />
        <Item
          isPacked={true}
          name="Helmet with a golden leaf"
        />
        <Item
          isPacked={false}
          name="Photo of Tam"
        />
      </ul>
    </section>
  );
}
```
- 삼항 조건 연산자 : `조건? true: false`

## keeping components pure
- pure function
  - it minds its own business
  - same input, same output

## UI as a Tree
- the render tree: 컴포넌트 중첩
  - root node= app의 root 컴포넌트
  - 앱의 single rendering 나타냄
  - conditional rendering 사용 가능
- the module dependency tree
  - 컴포넌트 및 로직 분리
  - 각 노드는 모듈(edge는 해당 module의 `import` statement)
  - root node = root module = the entrypoiny file
  - bundler = the tool responsible for bundling all the necessary JS to Client
  - 
