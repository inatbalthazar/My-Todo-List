import { useState } from 'react';
import Navbar from './components/Navbar';
import CharacterSelect from './components/CharacterSelect';
import FlappyBirdGame from './components/FlappyBirdGame';
import WeaponShop from './components/WeaponShop';
import BossBattle from './components/BossBattle';
import PlayerWin from './components/PlayerWin';
import PlayerLose from './components/PlayerLose';
import MessageProvider from './context/MessageProvider';
import { BOSS_DATA, getBossPhase } from './mock-data/villian';
import { DEFAULT_WEAPON } from './mock-data/weapons';
import { GAME_PHASES, GAME_RULES } from './mock-data/gameRules';

// Initial state values matching game rules contract
const INITIAL_PLAYER_HP = GAME_RULES.INITIAL_PLAYER_HP;
const INITIAL_BOSS_HP = BOSS_DATA.maxHp;
const INITIAL_TIME_LEFT = GAME_RULES.INITIAL_TIME_LEFT;
const INITIAL_COINS = GAME_RULES.INITIAL_COINS;

function AppContent() {
  // Stage / Phase State
  const [stage, setStage] = useState('select'); // 'select' | 'flappy' | 'shop' | 'boss' | 'win' | 'lose'
  const [gamePhase, setGamePhase] = useState(GAME_PHASES.CHARACTER_SELECT);

  
  // Game Session Data State
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [playerHp, setPlayerHp] = useState(INITIAL_PLAYER_HP);
  const [bossHp, setBossHp] = useState(INITIAL_BOSS_HP);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME_LEFT);
  const [coins, setCoins] = useState(INITIAL_COINS);
  const [bigCoinsCollected, setBigCoinsCollected] = useState(0);
  const [equippedWeapon, setEquippedWeapon] = useState(null);
  const [weaponDamage, setWeaponDamage] = useState(DEFAULT_WEAPON.damage);
  const [result, setResult] = useState(null); // 'WIN' | 'LOSE' | null

  // Current Boss Phase calculated from Boss HP
  const currentBossPhase = getBossPhase(bossHp);

  // Reset / Play Again handler
  const handleReset = () => {
    setStage('select');
    setGamePhase(GAME_PHASES.CHARACTER_SELECT);
    setSelectedCharacter(null);
    setPlayerHp(INITIAL_PLAYER_HP);
    setBossHp(INITIAL_BOSS_HP);
    setTimeLeft(INITIAL_TIME_LEFT);
    setCoins(INITIAL_COINS);
    setBigCoinsCollected(0);
    setEquippedWeapon(null);
    setWeaponDamage(DEFAULT_WEAPON.damage);
    setResult(null);
  };

  // Step 1: Character selected
  const handleSelectCharacter = (char) => {
    setSelectedCharacter(char);
    setPlayerHp(INITIAL_PLAYER_HP);
    setBossHp(INITIAL_BOSS_HP);
    setCoins(INITIAL_COINS);
    setBigCoinsCollected(0);
    setTimeLeft(INITIAL_TIME_LEFT);
    setStage('flappy');
    setGamePhase(GAME_PHASES.SURVIVAL);
  };

  // Step 2: Flappy Bird completed (60s timer survived)
  const handleFlappyComplete = () => {
    setStage('shop');
    setGamePhase(GAME_PHASES.SHOP);
  };

  // Step 2b: Flappy Bird game over (HP reached 0)
  const handleFlappyGameOver = () => {
    setResult('LOSE');
    setStage('lose');
    setGamePhase(GAME_PHASES.RESULT);
  };

  // Step 3: Weapon chosen from shop
  const handleSelectWeapon = (weapon) => {
    const selectedWep = weapon || DEFAULT_WEAPON;
    setEquippedWeapon(selectedWep);
    setWeaponDamage(selectedWep.damage || selectedWep.dmg || DEFAULT_WEAPON.damage);
    setStage('boss');
    setGamePhase(GAME_PHASES.BOSS);
  };

  // Step 4: Victory against Boss
  const handleVictory = () => {
    setResult('WIN');
    setStage('win');
    setGamePhase(GAME_PHASES.RESULT);
  };

  // Step 4b: Defeat by Boss
  const handleDefeat = () => {
    setResult('LOSE');
    setStage('lose');
    setGamePhase(GAME_PHASES.RESULT);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top HUD Navigation Bar */}
      <Navbar
        stage={stage}
        gamePhase={gamePhase}
        playerHp={playerHp}
        coins={coins}
        selectedCharacter={selectedCharacter}
        onReset={handleReset}
      />


      {/* Game Content Stage Router */}
      <main className="flex-1 py-6 px-4">
        {stage === 'select' && (
          <CharacterSelect onSelectCharacter={handleSelectCharacter} />
        )}

        {stage === 'flappy' && selectedCharacter && (
          <FlappyBirdGame
            character={selectedCharacter}
            playerHp={playerHp}
            setPlayerHp={setPlayerHp}
            coins={coins}
            setCoins={setCoins}
            timeLeft={timeLeft}
            setTimeLeft={setTimeLeft}
            bigCoinsCollected={bigCoinsCollected}
            setBigCoinsCollected={setBigCoinsCollected}
            onStageComplete={handleFlappyComplete}
            onGameOver={handleFlappyGameOver}
          />
        )}

        {stage === 'shop' && (
          <WeaponShop
            coins={coins}
            onSelectWeapon={handleSelectWeapon}
          />
        )}

        {stage === 'boss' && selectedCharacter && (
          <BossBattle
            character={selectedCharacter}
            playerHp={playerHp}
            setPlayerHp={setPlayerHp}
            bossHp={bossHp}
            setBossHp={setBossHp}
            bossPhase={currentBossPhase}
            weapon={equippedWeapon}
            weaponDamage={weaponDamage}
            onVictory={handleVictory}
            onDefeat={handleDefeat}
          />
        )}

        {stage === 'win' && selectedCharacter && (
          <PlayerWin
            character={selectedCharacter}
            weapon={equippedWeapon}
            coins={coins}
            playerHp={playerHp}
            bossHp={0}
            result={result}
            onRestart={handleReset}
          />
        )}

        {stage === 'lose' && (
          <PlayerLose
            character={selectedCharacter}
            weapon={equippedWeapon}
            coins={coins}
            playerHp={playerHp}
            bossHp={bossHp}
            result={result}
            onRestart={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/60 border-t border-slate-800 py-3 text-center text-xs text-slate-500">
        Flappy RPG Boss Game • Built with React, Tailwind CSS & HTML5 • React Build Day
      </footer>
    </div>
  );
}

function App() {
  return (
    <MessageProvider>
      <AppContent />
    </MessageProvider>
  );
}

export default App;

