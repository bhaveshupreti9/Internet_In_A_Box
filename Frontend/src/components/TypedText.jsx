import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';

const TypedText = ({ strings, className }) => {
  const el = useRef(null);
  const typed = useRef(null);

  useEffect(() => {
    const options = {
      strings: strings,
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      backDelay: 2000,
      showCursor: true,
      cursorChar: '|',
    };

    typed.current = new Typed(el.current, options);

    return () => {
      typed.current.destroy();
    };
  }, [strings]);

  return <span ref={el} className={className} />;
};

export default TypedText;