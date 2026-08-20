import { useState, useEffect, useRef, useCallback, Fragment } from 'react';
import { useMessage } from '../context/MessageContext';

const FlappyBirdGame = ({ character, playerHp, setPlayerHp, coins, setCoins, onStageComplete, onGameOver }) => {
  const [timeLeft, setTimeLeft] = useState(60); // 1 min timer
  const [birdY, setBirdY] = useState(200);
  const [velocity, setVelocity] = useState(0);
  const [pipes, setPipes] = useState([]);
  const [bigCoins, setBigCoins] = useState([]);
  const [bigCoinsSpawnedCount, setBigCoinsSpawnedCount] = useState(0);
  const [hitEffect, setHitEffect] = useState(false);
  const [invulnerable, setInvulnerable] = useState(false);
  const [damageLog, setDamageLog] = useState(null);

  const { notifyHit } = useMessage();
  const gameAreaRef = useRef(null);
  const requestRef = useRef(null);
  const lastPipeTimeRef = useRef(0);

  // Physics constants
  const GRAVITY = 0.45;
  const JUMP_STRENGTH = -8;
  const GAME_HEIGHT = 420;
  const GAME_WIDTH = 640;

  // Jump handler
  const handleJump = useCallback(() => {
    setVelocity(JUMP_STRENGTH);
  }, [JUMP_STRENGTH]);

  // Keyboard spacebar control
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleJump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJump]);

  // Trigger hit obstacle
  const triggerHit = useCallback(() => {
    if (invulnerable) return;

    setInvulnerable(true);
    setHitEffect(true);
    setDamageLog('-300 HP | -5 Coins');
    notifyHit(300);

    // Reduce HP (-300)
    setPlayerHp((prevHp) => {
      const newHp = prevHp - 300;
      if (newHp <= 0) {
        onGameOver();
        return 0;
      }
      return newHp;
    });

    // Reduce Coins (-5)
    setCoins((prevCoins) => Math.max(0, prevCoins - 5));

    // Reset effects
    setTimeout(() => setHitEffect(false), 300);
    setTimeout(() => {
      setInvulnerable(false);
      setDamageLog(null);
    }, 1200);
  }, [invulnerable, notifyHit, onGameOver, setCoins, setPlayerHp]);

  // 1. Timer countdown & Passive +1 coin/sec
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });

      // Passive 1 coin per sec
      setCoins((c) => c + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [setCoins]);

  // 2. Big coin spawner every 5 sec (max 10 times)
  useEffect(() => {
    const bigCoinTimer = setInterval(() => {
      setBigCoinsSpawnedCount((count) => {
        if (count < 10) {
          const newCoin = {
            id: Date.now(),
            x: GAME_WIDTH,
            y: Math.floor(Math.random() * (GAME_HEIGHT - 120)) + 60,
            value: 10
          };
          setBigCoins((prev) => [...prev, newCoin]);
          return count + 1;
        }
        return count;
      });
    }, 5000);

    return () => clearInterval(bigCoinTimer);
  }, []);

  // 3. Stage Complete check (60s timer finished)
  useEffect(() => {
    if (timeLeft === 0 && playerHp > 0) {
      onStageComplete();
    }
  }, [timeLeft, playerHp, onStageComplete]);

  // 4. Game Loop (Physics, Pipes, Collisions)
  useEffect(() => {
    const updateGame = () => {
      // Apply gravity to bird
      setBirdY((y) => {
        const nextY = y + velocity;
        // Floor collision
        if (nextY >= GAME_HEIGHT - 40) {
          triggerHit();
          return GAME_HEIGHT - 40;
        }
        // Ceiling collision
        if (nextY <= 0) return 0;
        return nextY;
      });

      setVelocity((v) => v + GRAVITY);

      // Spawn pipes
      const now = Date.now();
      if (now - lastPipeTimeRef.current > 1800) {
        lastPipeTimeRef.current = now;
        const gapHeight = 130;
        const topHeight = Math.floor(Math.random() * (GAME_HEIGHT - gapHeight - 100)) + 40;
        setPipes((prev) => [
          ...prev,
          {
            id: now,
            x: GAME_WIDTH,
            topHeight,
            bottomHeight: GAME_HEIGHT - topHeight - gapHeight,
            passed: false
          }
        ]);
      }

      // Move pipes
      setPipes((prev) =>
        prev
          .map((pipe) => ({ ...pipe, x: pipe.x - 3.5 }))
          .filter((pipe) => pipe.x > -80)
      );

      // Move and collect big coins
      setBigCoins((prev) => {
        let collected = 0;
        const updated = [];
        for (const coin of prev) {
          const nextX = coin.x - 3.5;
          const dist = Math.hypot(nextX - 100, birdY - coin.y);
          if (dist < 32) {
            collected += 1;
          } else if (nextX > -40) {
            updated.push({ ...coin, x: nextX });
          }
        }
        if (collected > 0) {
          setCoins((c) => c + collected * 10);
        }
        return updated;
      });

      requestRef.current = requestAnimationFrame(updateGame);
    };

    requestRef.current = requestAnimationFrame(updateGame);
    return () => cancelAnimationFrame(requestRef.current);
  }, [birdY, velocity, triggerHit, setCoins]);

  // 5. Pipe Collision Detection
  useEffect(() => {
    const birdX = 100;
    const birdRadius = 18;

    // Check pipe collisions
    pipes.forEach((pipe) => {
      if (pipe.x < birdX + birdRadius && pipe.x + 60 > birdX - birdRadius) {
        // Top pipe collision OR Bottom pipe collision
        if (birdY < pipe.topHeight || birdY + birdRadius * 2 > GAME_HEIGHT - pipe.bottomHeight) {
          triggerHit();
        }
      }
    });
  }, [birdY, pipes, triggerHit]);

  return (
    <div className="max-w-4xl mx-auto p-4 flex flex-col items-center">
      {/* Stage Header */}
      <div className="w-full flex items-center justify-between bg-slate-800/90 p-4 rounded-2xl border border-slate-700 mb-4 text-white">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏃‍♂️</span>
          <div>
            <h3 className="font-bold text-amber-400">PHASE 1: FLAPPY RUNNER</h3>
            <p className="text-xs text-slate-400">หลบสิ่งกีดขวาง เก็บคอยน์ ({coins} pts) ให้รอด 60 วินาที</p>
          </div>
        </div>


        {/* Countdown Timer */}
        <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-xl border border-amber-500/40">
          <span className="text-lg">⏱️</span>
          <span className="text-2xl font-extrabold text-amber-400 font-mono">{timeLeft}s</span>
        </div>
      </div>

      {/* Game Canvas Container */}
      <div
        ref={gameAreaRef}
        onClick={handleJump}
        className={`relative w-full max-w-[640px] h-[420px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-4 ${
          hitEffect ? 'border-red-500 animate-bounce' : 'border-slate-700'
        } cursor-pointer select-none`}
      >
        {/* Background Clouds & Grid */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 opacity-90"></div>
        <div className="absolute top-6 left-10 text-6xl opacity-20">☁️</div>
        <div className="absolute top-16 right-20 text-6xl opacity-20">☁️</div>

        {/* Damage Warning Popup */}
        {damageLog && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-red-600/90 text-white font-extrabold px-4 py-2 rounded-full shadow-lg border border-red-400 animate-pulse text-sm z-30">
            💥 HIT! {damageLog}
          </div>
        )}

        {/* Big Coin Spawner Notification */}
        <div className="absolute top-4 left-4 text-[11px] text-amber-300/80 bg-slate-800/60 px-3 py-1 rounded-full border border-slate-700">
          🪙 Big Coins: {bigCoinsSpawnedCount} / 10 (+10 pts)
        </div>

        {/* Player Character */}
        <div
          className={`absolute left-[100px] text-4xl transition-transform duration-75 z-20 ${
            invulnerable ? 'opacity-50 animate-pulse' : 'opacity-100'
          }`}
          style={{
            top: `${birdY}px`,
            transform: `rotate(${Math.min(Math.max(velocity * 4, -30), 70)}deg)`
          }}
        >
          {character.avatar}
        </div>

        {/* Pipe Obstacles */}
        {pipes.map((pipe) => (
          <Fragment key={pipe.id}>

            {/* Top Pipe */}
            <div
              className="absolute bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-700 border-2 border-emerald-900 rounded-b-xl shadow-lg"
              style={{
                left: `${pipe.x}px`,
                top: 0,
                width: '60px',
                height: `${pipe.topHeight}px`
              }}
            >
              <div className="w-full h-4 bg-emerald-800 absolute bottom-0 rounded-b-sm border-t border-emerald-400"></div>
            </div>
            {/* Bottom Pipe */}
            <div
              className="absolute bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-700 border-2 border-emerald-900 rounded-t-xl shadow-lg"
              style={{
                left: `${pipe.x}px`,
                bottom: 0,
                width: '60px',
                height: `${pipe.bottomHeight}px`
              }}
            >
              <div className="w-full h-4 bg-emerald-800 absolute top-0 rounded-t-sm border-b border-emerald-400"></div>
            </div>
          </Fragment>

        ))}

        {/* Big Bonus Coins */}
        {bigCoins.map((coin) => (
          <div
            key={coin.id}
            className="absolute text-3xl animate-bounce z-10 filter drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]"
            style={{
              left: `${coin.x}px`,
              top: `${coin.y}px`
            }}
          >
            🪙
          </div>
        ))}

        {/* Instructions Overlay */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-slate-800/80 backdrop-blur-sm text-slate-300 text-xs px-4 py-1.5 rounded-full border border-slate-700 pointer-events-none">
          💡 คลิกที่หน้าจอ หรือ กด <kbd className="bg-slate-700 text-white px-1.5 py-0.5 rounded text-[10px]">Spacebar</kbd> เพื่อกระโดด
        </div>
      </div>
    </div>
  );
};

export default FlappyBirdGame;
