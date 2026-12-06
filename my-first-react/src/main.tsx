import { createRoot } from 'react-dom/client'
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

createRoot(document.getElementById('root')!).render(
  <Box1 />
)
