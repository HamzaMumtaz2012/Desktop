'use client'
import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';

export default function Home() {
  // Create reference to store the DOM element containing the animation
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [` Building Production Ready,<br><span class="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 bg-clip-text text-transparent" >Full Stack Web Experiences</span><br >From Scratch.`],
          contentType: 'html',
      typeSpeed: 50,
      cursorChar: '|',
    });

    return () => {
      
      typed.destroy();
    };
  }, []);

  return (
    <div className="App">
      <h1 className="md:text-5xl lg:text-6xl sm:text-3xl text-md font-bold ml-9 sm:ml-18 mt-10">
  <span ref={el}></span>
</h1>
      
    </div>
  );
}
