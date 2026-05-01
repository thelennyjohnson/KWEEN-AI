import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
    } else {
      const t = setTimeout(() => setShow(false), 220);
      return () => clearTimeout(t);
    }
  }, [visible]);

  return (
    <div
      className={`fixed left-1/2 bottom-7 -translate-x-1/2 px-4 py-3 rounded-full text-white text-xs pointer-events-none transition-all duration-200 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3.5'
      }`}
      style={{ background: 'rgba(26,26,46,0.92)', whiteSpace: 'nowrap' }}
    >
      {show ? message : ''}
    </div>
  );
}
