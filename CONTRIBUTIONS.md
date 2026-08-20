# 📝 Contributions Table

| Member (Developer) | Component(s) built | Uses shared state? | Integrated into | Description |
|---|---|---|---|---|
| **Solo Developer** | `App.jsx` | Yes (State Machine) | Root | Main state orchestrator managing game flow, HP, Coins, and active stages |
| **Solo Developer** | `Navbar.jsx` | Yes (stage, playerHp, coins, selectedCharacter) | App | Top HUD navigation displaying real-time character info, HP bar & coins |
| **Solo Developer** | `CharacterSelect.jsx` | Yes (onSelectCharacter) | App | Hero selection interface allowing choice of 1 out of 5 characters |
| **Solo Developer** | `FlappyBirdGame.jsx` | Yes (playerHp, setPlayerHp, coins, setCoins) | App | 60s Flappy Bird gameplay stage with gravity physics, obstacle collision & coin system |
| **Solo Developer** | `WeaponShop.jsx` | Yes (coins, onSelectWeapon) | App | Weapon purchasing shop matching flowchart prices & damage values |
| **Solo Developer** | `BossBattle.jsx` | Yes (playerHp, setPlayerHp, weapon, victory/defeat handlers) | App | Boss battle stage featuring click attacks, dynamic 3-phase boss transformations & DPS loop |
| **Solo Developer** | `PlayerWin.jsx` | Yes (character, weapon, coins, playerHp) | App | Victory celebratory result screen with summary statistics |
| **Solo Developer** | `PlayerLose.jsx` | Yes (character) | App | Game over defeat result screen with restart handler |

> **Note:** 100% of all components, features, game physics, and visual interfaces were designed and implemented by the solo developer for this project.
