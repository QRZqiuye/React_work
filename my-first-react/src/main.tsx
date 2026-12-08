import { createRoot } from 'react-dom/client'
import { useState, type ChangeEvent, type FormEvent } from 'react';

import Box from './Box.tsx';

function Box1() {
  return (
    <div>
      <Box>
        <h1>안녕하세요.</h1>
        <p>이 부분은 Box 컨포너트 children 입니다.</p>
      </Box>
    </div>
  )
}

function Box2() {
  const sayHi = (name:string) => {
    alert(`${name}님, 안녕하세요.`);
  }
  return (
    <button onClick={() => sayHi("홍길동")}>인사 버튼</button>
  )
}

function App() {

  const [name, setName] = useState("");

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setName(e.target.value);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert(name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>이름 입력: </label>
      <textarea
        value={name}
        onChange={handleChange}
      />
      <p>입력한 값: {name}</p>
      <input type="submit" />
    </form>
  )
}

function App1() {
  const [myFlower, setMyFlower] = useState("무궁화");

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setMyFlower(e.target.value);
    alert(e.target.value);
  }

  return (
    <form>
      <select value={myFlower} onChange={handleChange}>
        <option value="장미꽃">장미꽃</option>
        <option value="국화">국화</option>
        <option value="민들레">민들레</option>
      </select>
    </form>
  )
}

function App2() {
  const [flower, setFlower] = useState({
    color: '',
    kind: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const value = e.target.value;
    setFlower(values => ( { ...values, [name]: value}));
  }

  return (
    <form>
      Color: <input
      type="text"
      name="color"
      value={flower.color}
      onChange={handleChange}
      />
      Kind: <input
      type="text"
      name="kind"
      value={flower.kind}
      onChange={handleChange}
      />
      <p>{flower.color} {flower.kind}</p>
    </form>
  )
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>현재 카운트: {count}</h1>
      <button onClick={() => setCount(count + 1)}> + 증가 </button>
      <button onClick={() => setCount(count - 1)}> - 증가 </button>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <>
    <Box1 />
    <Box2 />
    <App />
    <App1 />
    <App2 />
    <Counter />
  </>
)
