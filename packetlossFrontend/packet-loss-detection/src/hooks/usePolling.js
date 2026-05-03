import { useEffect, useRef } from 'react';

const usePolling = (fn, interval = 5000) => {
  const savedRef = useRef();
  useEffect(() => {
    savedRef.current = fn;
  }, [fn]);

  useEffect(() => {
    const tick = () => savedRef.current && savedRef.current();
    tick();
    const id = setInterval(tick, interval);
    return () => clearInterval(id);
  }, [interval]);
};

export default usePolling;
