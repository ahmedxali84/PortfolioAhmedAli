import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
  const cursorDot = useRef(null);
  const cursorOutline = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      if (cursorDot.current) {
        cursorDot.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
      }
      if (cursorOutline.current) {
        cursorOutline.current.style.transform = `translate(${x - 20}px, ${y - 20}px)`;
      }
    };

    const handleMouseEnterLink = () => {
      cursorOutline.current?.classList.add('hover');
    };
    const handleMouseLeaveLink = () => {
      cursorOutline.current?.classList.remove('hover');
    };

    window.addEventListener('mousemove', handleMouseMove);

    const links = document.querySelectorAll('a, button, [data-hover]');
    links.forEach(l => {
      l.addEventListener('mouseenter', handleMouseEnterLink);
      l.addEventListener('mouseleave', handleMouseLeaveLink);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <div ref={cursorDot} className="cursor-dot" />
      <div ref={cursorOutline} className="cursor-outline" />
    </>
  );
}
