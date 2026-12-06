import type { ReactNode } from 'react';

type BoxProps = {
  children: ReactNode;
};

function Box({ children }: BoxProps) {
  const style1 = {
    border: '2px solid blue',
    padding: '10px',
    margin: '10px'
  };

  return (
    <div style={style1}>
      {children}
    </div>
  );
}

export default Box;