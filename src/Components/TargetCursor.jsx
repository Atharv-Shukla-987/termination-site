import { useEffect, useRef, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';

const TargetCursor = ({
  targetSelector = '.cursor-target',
  spinDuration = 2,
  hideDefaultCursor = true,
  hoverDuration = 0.3,
  parallaxOn = true
}) => {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const cornersRef = useRef(null);
  const spinTl = useRef(null);

  const isActiveRef = useRef(false);
  const targetCornerPositionsRef = useRef(null);
  const activeStrengthRef = useRef(0);

  const constants = useMemo(() => ({
    borderWidth: 3,
    cornerSize: 12
  }), []);

  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth <= 768 || ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  }, []);

  const moveCursor = useCallback((x, y) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x,
      y,
      duration: 0.1,
      ease: 'power3.out'
    });
  }, []);

  useEffect(() => {
    if (isMobile || !cursorRef.current) return;

    const cursor = cursorRef.current;
    const corners = cursor.querySelectorAll('.target-cursor-corner');
    cornersRef.current = corners;

    if (hideDefaultCursor) {
      document.body.style.cursor = 'none';
    }

    // 1. INITIAL SETTINGS (Replacing CSS Translates)
    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 });
    gsap.set(dotRef.current, { xPercent: -50, yPercent: -50 });
    
    const resetCorners = () => {
      const { cornerSize } = constants;
      const positions = [
        { x: -cornerSize * 1.5, y: -cornerSize * 1.5 },
        { x: cornerSize * 0.5, y: -cornerSize * 1.5 },
        { x: cornerSize * 0.5, y: cornerSize * 0.5 },
        { x: -cornerSize * 1.5, y: cornerSize * 0.5 }
      ];
      corners.forEach((corner, i) => {
        gsap.to(corner, { x: positions[i].x, y: positions[i].y, duration: 0.3, ease: 'power3.out' });
      });
    };

    resetCorners();

    // 2. SPIN ANIMATION
    const startSpin = () => {
      spinTl.current = gsap.to(cursor, {
        rotation: '+=360',
        duration: spinDuration,
        ease: 'none',
        repeat: -1
      });
    };
    startSpin();

    // 3. TICKER LOGIC (Magnetic Snap)
    const tickerFn = () => {
      if (!isActiveRef.current || !targetCornerPositionsRef.current) return;
      
      const strength = activeStrengthRef.current;
      const curX = gsap.getProperty(cursor, 'x');
      const curY = gsap.getProperty(cursor, 'y');

      corners.forEach((corner, i) => {
        const targetPos = targetCornerPositionsRef.current[i];
        // Calculate position relative to cursor center
        const relX = targetPos.x - curX;
        const relY = targetPos.y - curY;

        const currentX = gsap.getProperty(corner, 'x');
        const currentY = gsap.getProperty(corner, 'y');

        gsap.set(corner, {
          x: currentX + (relX - currentX) * strength,
          y: currentY + (relY - currentY) * strength
        });
      });
    };

    // 4. EVENT HANDLERS
    const onMouseMove = (e) => moveCursor(e.clientX, e.clientY);
    
    const onMouseOver = (e) => {
      const target = e.target.closest(targetSelector);
      if (!target || isActiveRef.current) return;

      isActiveRef.current = true;
      spinTl.current?.pause();
      gsap.to(cursor, { rotation: 0, duration: 0.2 });

      const rect = target.getBoundingClientRect();
      const { borderWidth, cornerSize } = constants;

      targetCornerPositionsRef.current = [
        { x: rect.left - borderWidth, y: rect.top - borderWidth },
        { x: rect.right + borderWidth - cornerSize, y: rect.top - borderWidth },
        { x: rect.right + borderWidth - cornerSize, y: rect.bottom + borderWidth - cornerSize },
        { x: rect.left - borderWidth, y: rect.bottom + borderWidth - cornerSize }
      ];

      // Animate strength from 0 to 1
      const proxy = { val: 0 };
      gsap.to(proxy, {
        val: 1,
        duration: hoverDuration,
        ease: "power2.out",
        onUpdate: () => { activeStrengthRef.current = proxy.val; }
      });

      gsap.ticker.add(tickerFn);

      const onMouseLeave = () => {
        isActiveRef.current = false;
        gsap.ticker.remove(tickerFn);
        
        const exitProxy = { val: activeStrengthRef.current };
        gsap.to(exitProxy, {
          val: 0,
          duration: 0.3,
          onUpdate: () => { activeStrengthRef.current = exitProxy.val; },
          onComplete: () => {
            resetCorners();
            startSpin();
          }
        });
        target.removeEventListener('mouseleave', onMouseLeave);
      };

      target.addEventListener('mouseleave', onMouseLeave);
    };

    const onMouseDown = () => {
      gsap.to(dotRef.current, { scale: 1.5, duration: 0.2 });
      gsap.to(cursor, { scale: 0.8, duration: 0.2 });
    };
    const onMouseUp = () => {
      gsap.to(dotRef.current, { scale: 1, duration: 0.2 });
      gsap.to(cursor, { scale: 1, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      gsap.ticker.remove(tickerFn);
      spinTl.current?.kill();
      document.body.style.cursor = 'auto';
    };
  }, [isMobile, moveCursor, targetSelector, spinDuration, hoverDuration, constants, hideDefaultCursor]);

  if (isMobile) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-0 h-0 pointer-events-none z-[9999]"
    >
      {/* Center Dot */}
      <div
        ref={dotRef}
        className="absolute bg-white rounded-full w-1 h-1"
      />

      {/* Corners */}
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="target-cursor-corner absolute w-3 h-3 border-[2px] border-white"
          style={{
            borderRight: i === 1 || i === 2 ? '2px solid white' : 'none',
            borderLeft: i === 0 || i === 3 ? '2px solid white' : 'none',
            borderTop: i === 0 || i === 1 ? '2px solid white' : 'none',
            borderBottom: i === 2 || i === 3 ? '2px solid white' : 'none',
          }}
        />
      ))}
    </div>
  );
};

export default TargetCursor;