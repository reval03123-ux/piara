import React, { useCallback, useEffect, useState } from 'react';
import {
  DAILY_QUESTS_TEMPLATE,
  INITIAL_INVENTORY,
  INITIAL_PETS,
  formatCoins,
} from './data/pets';
import { soundFx } from './utils/sound';
import { Header } from './components/Header';
import { RuangUtama } from './components/RuangUtama';
import { AdopsiView } from './components/AdopsiView';
import { TokoGameView } from './components/TokoGameView';
import { BerandaView } from './components/BerandaView';

const STORAGE_KEY = 'piara_state_v1';

function createInitialState() {
  return {
    coins: 1250,
    pets: INITIAL_PETS,
    activePetId: 'zowski',
    inventory: INITIAL_INVENTORY,
    ownedThemes: ['hangat'],
    activeTheme: 'hangat',
    quests: DAILY_QUESTS_TEMPLATE.map((q) => ({ ...q, progress: 0, claimed: false })),
    soundEnabled: true,
    darkMode: false,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return { ...createInitialState(), ...parsed };
  } catch {
    return createInitialState();
  }
}

function clampStat(val) {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function applyXp(pet, gain) {
  let xp = pet.xp + gain;
  let level = pet.level;
  let leveledUp = false;

  while (xp >= level * 100) {
    xp -= level * 100;
    level += 1;
    leveledUp = true;
  }

  return { pet: { ...pet, xp, level }, leveledUp };
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeTab, setActiveTab] = useState('ruang-utama');
  const [customSpeech, setCustomSpeech] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  // Background music: play on load (looping) & fallback to first user interaction if blocked by autoplay policy
  useEffect(() => {
    if (!state.soundEnabled) {
      soundFx.stopBgm();
      return undefined;
    }

    let unlockHandler = null;
    soundFx.startBgm(true).then((started) => {
      if (!started) {
        unlockHandler = () => {
          soundFx.startBgm(true);
          window.removeEventListener('pointerdown', unlockHandler);
          window.removeEventListener('keydown', unlockHandler);
        };
        window.addEventListener('pointerdown', unlockHandler, { once: true });
        window.addEventListener('keydown', unlockHandler, { once: true });
      }
    });

    return () => {
      if (unlockHandler) {
        window.removeEventListener('pointerdown', unlockHandler);
        window.removeEventListener('keydown', unlockHandler);
      }
    };
  }, [state.soundEnabled]);

  // Gentle simulation tick every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        const nextPets = {};
        for (const [id, pet] of Object.entries(prev.pets)) {
          if (pet.isSleeping) {
            const recovered = clampStat(pet.energy + 6);
            nextPets[id] = {
              ...pet,
              energy: recovered,
              hunger: clampStat(pet.hunger - 1),
              isSleeping: recovered >= 100 ? false : true,
            };
          } else {
            nextPets[id] = {
              ...pet,
              hunger: clampStat(pet.hunger - 1.5),
              hygiene: clampStat(pet.hygiene - 1),
              happiness: clampStat(pet.happiness - 1),
              energy: clampStat(pet.energy - 1),
            };
          }
        }
        return { ...prev, pets: nextPets };
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const incrementQuest = (quests, questId) =>
    quests.map((q) => (q.id === questId ? { ...q, progress: q.progress + 1 } : q));

  const handleSelectPet = (petId) => {
    soundFx.pop(state.soundEnabled);
    setCustomSpeech('');
    setState((prev) => ({ ...prev, activePetId: petId }));
  };

  const handleGreetPet = () => {
    soundFx.greetPet(state.soundEnabled);
    const pet = state.pets[state.activePetId];
    if (!pet) return;
    if (pet.isSleeping) {
      setCustomSpeech(`${pet.name} menggeliat pelan dalam tidurnya... Zzz.`);
      return;
    }
    const greetings = pet.greetings || ['Hai! Senang sekali bertemu denganmu!'];
    const randomLine = greetings[Math.floor(Math.random() * greetings.length)];
    setCustomSpeech(randomLine);
    setState((prev) => {
      const current = prev.pets[prev.activePetId];
      const { pet: updatedPet, leveledUp } = applyXp(
        { ...current, happiness: clampStat(current.happiness + 3) },
        5
      );
      if (leveledUp) {
        soundFx.levelUp(prev.soundEnabled);
        showToast(`${updatedPet.name} naik ke Lv. ${updatedPet.level}!`);
      }
      return {
        ...prev,
        pets: { ...prev.pets, [prev.activePetId]: updatedPet },
      };
    });
  };

  const handleCareAction = (actionType) => {
    setState((prev) => {
      const pet = prev.pets[prev.activePetId];
      if (!pet) return prev;

      if (actionType === 'sleep') {
        soundFx.sleep(prev.soundEnabled);
        const nextSleep = !pet.isSleeping;
        setCustomSpeech(
          nextSleep
            ? `Selamat tidur, ${pet.name}... Energi akan pulih perlahan.`
            : `Selamat pagi! ${pet.name} siap beraktivitas lagi!`
        );
        return {
          ...prev,
          pets: {
            ...prev.pets,
            [pet.id]: { ...pet, isSleeping: nextSleep, energy: nextSleep ? pet.energy : clampStat(pet.energy + 10) },
          },
        };
      }

      if (pet.isSleeping) return prev;

      let nextStats = { ...pet };
      let xpGain = 12;
      let questId = null;

      if (actionType === 'feed') {
        soundFx.feed(prev.soundEnabled);
        nextStats.hunger = clampStat(pet.hunger + 20);
        nextStats.happiness = clampStat(pet.happiness + 6);
        setCustomSpeech(`Nyam nyam! Terima kasih makanannya, enak sekali!`);
        questId = 'feed';
      } else if (actionType === 'play') {
        if (pet.energy < 15) {
          setCustomSpeech(`Aku terlalu lelah untuk main... Istirahat dulu yuk!`);
          return prev;
        }
        soundFx.play(prev.soundEnabled);
        nextStats.happiness = clampStat(pet.happiness + 22);
        nextStats.energy = clampStat(pet.energy - 12);
        nextStats.hygiene = clampStat(pet.hygiene - 6);
        xpGain = 18;
        setCustomSpeech(`Horeee! Main bareng kamu selalu seru banget!`);
        questId = 'play';
      } else if (actionType === 'bath') {
        soundFx.bath(prev.soundEnabled);
        nextStats.hygiene = clampStat(pet.hygiene + 28);
        nextStats.happiness = clampStat(pet.happiness + 8);
        setCustomSpeech(`Segar dan wangi! Gelembungnya lucu-lucu~`);
        questId = 'bath';
      }

      const { pet: updatedPet, leveledUp } = applyXp(nextStats, xpGain);
      if (leveledUp) {
        soundFx.levelUp(prev.soundEnabled);
        showToast(`${updatedPet.name} naik ke Lv. ${updatedPet.level}!`);
      }

      return {
        ...prev,
        pets: { ...prev.pets, [pet.id]: updatedPet },
        quests: questId ? incrementQuest(prev.quests, questId) : prev.quests,
      };
    });
  };

  const handleUseItem = (item) => {
    setState((prev) => {
      const count = prev.inventory[item.id] || 0;
      const pet = prev.pets[prev.activePetId];
      if (count <= 0 || !pet || pet.isSleeping) return prev;

      soundFx.feed(prev.soundEnabled);
      const eff = item.effects;
      const nextStats = {
        ...pet,
        hunger: clampStat(pet.hunger + (eff.hunger || 0)),
        happiness: clampStat(pet.happiness + (eff.happiness || 0)),
        hygiene: clampStat(pet.hygiene + (eff.hygiene || 0)),
        energy: clampStat(pet.energy + (eff.energy || 0)),
      };

      const { pet: updatedPet, leveledUp } = applyXp(nextStats, eff.xp || 10);
      if (leveledUp) {
        soundFx.levelUp(prev.soundEnabled);
        showToast(`${updatedPet.name} naik ke Lv. ${updatedPet.level}!`);
      }

      setCustomSpeech(`${pet.name} memakai ${item.name}!`);
      const questId =
        item.category === 'Makanan' ? 'feed' : item.category === 'Mainan' ? 'play' : item.category === 'Perawatan' ? 'bath' : null;

      return {
        ...prev,
        inventory: { ...prev.inventory, [item.id]: count - 1 },
        pets: { ...prev.pets, [pet.id]: updatedPet },
        quests: questId ? incrementQuest(prev.quests, questId) : prev.quests,
      };
    });
  };

  const handleClaimQuest = (questId) => {
    setState((prev) => {
      const quest = prev.quests.find((q) => q.id === questId);
      if (!quest || quest.claimed || quest.progress < quest.target) return prev;

      soundFx.coin(prev.soundEnabled);
      const pet = prev.pets[prev.activePetId];
      const { pet: updatedPet, leveledUp } = applyXp(pet, quest.rewardXp);
      if (leveledUp) {
        soundFx.levelUp(prev.soundEnabled);
      }

      showToast(`Misi selesai! +${formatCoins(quest.rewardCoins)} Koin & +${quest.rewardXp} XP`);
      return {
        ...prev,
        coins: prev.coins + quest.rewardCoins,
        pets: { ...prev.pets, [pet.id]: updatedPet },
        quests: prev.quests.map((q) => (q.id === questId ? { ...q, claimed: true } : q)),
      };
    });
  };

  const handleAdoptPet = (candidate) => {
    if (state.coins < candidate.fee || state.pets[candidate.id]) return;
    soundFx.levelUp(state.soundEnabled);

    const newPet = {
      id: candidate.id,
      name: candidate.name,
      species: candidate.species,
      personality: candidate.personality,
      favoriteFood: candidate.favoriteFood,
      level: 1,
      xp: 0,
      ...candidate.starterStats,
      isSleeping: false,
      adoptedAt: 'Baru saja',
      greetings: [
        `Hai! Aku ${candidate.name}, senang akhirnya bisa tinggal di sini!`,
        `Kamarnya nyaman sekali! Ayo kita berteman baik.`,
      ],
    };

    setState((prev) => ({
      ...prev,
      coins: prev.coins - candidate.fee,
      pets: { ...prev.pets, [candidate.id]: newPet },
      activePetId: candidate.id,
    }));
    setCustomSpeech(`Selamat datang di keluarga Piara, ${candidate.name}!`);
    setActiveTab('ruang-utama');
    showToast(`${candidate.name} berhasil diadopsi!`);
  };

  const handleBuyItem = (item) => {
    if (state.coins < item.price) return;
    soundFx.coin(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      coins: prev.coins - item.price,
      inventory: {
        ...prev.inventory,
        [item.id]: (prev.inventory[item.id] || 0) + 1,
      },
    }));
    showToast(`Membeli 1x ${item.name}`);
  };

  const handleBuyOrSelectTheme = (theme) => {
    const isOwned = state.ownedThemes.includes(theme.id);
    if (isOwned) {
      soundFx.pop(state.soundEnabled);
      setState((prev) => ({ ...prev, activeTheme: theme.id }));
      showToast(`Tema kamar diubah ke ${theme.name}`);
      return;
    }
    if (state.coins < theme.price) return;
    soundFx.coin(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      coins: prev.coins - theme.price,
      ownedThemes: [...prev.ownedThemes, theme.id],
      activeTheme: theme.id,
    }));
    showToast(`Tema ${theme.name} dibeli & dipasang!`);
  };

  const handleMiniGameReward = useCallback((coinsEarned, summary) => {
    setState((prev) => {
      soundFx.coin(prev.soundEnabled);
      return {
        ...prev,
        coins: prev.coins + coinsEarned,
        quests: incrementQuest(prev.quests, 'minigame'),
      };
    });
    showToast(`${summary} (+${formatCoins(coinsEarned)} Koin)`);
  }, [showToast]);

  const handleResetData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
    setCustomSpeech('');
    showToast('Progres berhasil direset ke awal.');
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface transition-colors duration-200">
      <Header
        activeTab={activeTab}
        onTabChange={(tab) => {
          soundFx.pop(state.soundEnabled);
          setActiveTab(tab);
        }}
        coins={state.coins}
        activePet={state.pets[state.activePetId] || Object.values(state.pets)[0]}
        pets={state.pets}
        onSelectPet={handleSelectPet}
        soundEnabled={state.soundEnabled}
        onToggleSound={() => setState((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
        darkMode={state.darkMode}
        onToggleDarkMode={() => setState((p) => ({ ...p, darkMode: !p.darkMode }))}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-gutter-lg py-3 sm:py-gutter-lg flex flex-col">
        {activeTab === 'ruang-utama' && (
          <RuangUtama
            pets={state.pets}
            activePetId={state.activePetId}
            onSelectPet={handleSelectPet}
            inventory={state.inventory}
            activeTheme={state.activeTheme}
            quests={state.quests}
            customSpeech={customSpeech}
            onGreetPet={handleGreetPet}
            onCareAction={handleCareAction}
            onUseItem={handleUseItem}
            onClaimQuest={handleClaimQuest}
            onGoToShop={() => setActiveTab('toko-game')}
          />
        )}

        {activeTab === 'adopsi' && (
          <AdopsiView
            pets={state.pets}
            coins={state.coins}
            onAdoptPet={handleAdoptPet}
            onVisitPet={(id) => {
              handleSelectPet(id);
              setActiveTab('ruang-utama');
            }}
          />
        )}

        {activeTab === 'toko-game' && (
          <TokoGameView
            coins={state.coins}
            inventory={state.inventory}
            ownedThemes={state.ownedThemes}
            activeTheme={state.activeTheme}
            onBuyItem={handleBuyItem}
            onBuyOrSelectTheme={handleBuyOrSelectTheme}
            onMiniGameReward={handleMiniGameReward}
          />
        )}

        {activeTab === 'beranda' && (
          <BerandaView
            pets={state.pets}
            coins={state.coins}
            quests={state.quests}
            soundEnabled={state.soundEnabled}
            darkMode={state.darkMode}
            onToggleSound={() => setState((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
            onToggleDarkMode={() => setState((p) => ({ ...p, darkMode: !p.darkMode }))}
            onVisitPet={(id) => {
              handleSelectPet(id);
              setActiveTab('ruang-utama');
            }}
            onNavigate={setActiveTab}
            onResetData={handleResetData}
          />
        )}
      </main>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-full bg-light-inverse-surface text-light-inverse-on-surface border-2 border-light-on-surface shadow-lg font-body text-body-md"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
