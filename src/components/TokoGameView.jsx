import React, { useEffect, useState } from 'react';
import { ROOM_THEMES, SHOP_ITEMS, formatCoins } from '../data/pets';

const MEMORY_ICONS = ['pets', 'cruelty_free', 'eco', 'star', 'favorite', 'wb_sunny'];

function CatchTreatGame({ onFinish }) {
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [targets, setTargets] = useState([]);

  useEffect(() => {
    if (!playing) return undefined;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawner = setInterval(() => {
      const isBomb = Math.random() < 0.22;
      const emoji = isBomb ? '💣' : ['🐟', '🥕', '🍓', '⭐'][Math.floor(Math.random() * 4)];
      const newTarget = {
        id: Date.now() + Math.random(),
        emoji,
        isBomb,
        points: isBomb ? -15 : emoji === '⭐' ? 25 : 15,
        left: 10 + Math.random() * 78,
        top: 12 + Math.random() * 68,
      };
      setTargets((prev) => [...prev.slice(-6), newTarget]);
    }, 650);

    return () => {
      clearInterval(timer);
      clearInterval(spawner);
    };
  }, [playing]);

  useEffect(() => {
    if (!playing && timeLeft === 0) {
      const coinsEarned = Math.max(20, Math.round(score * 0.8));
      onFinish(coinsEarned, `Skor Tangkap Camilan: ${score}`);
    }
  }, [playing, timeLeft, score, onFinish]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(20);
    setTargets([]);
    setPlaying(true);
  };

  const hitTarget = (target) => {
    if (!playing) return;
    setScore((prev) => Math.max(0, prev + target.points));
    setTargets((prev) => prev.filter((t) => t.id !== target.id));
  };

  return (
    <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-lg flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Tangkap Camilan
          </h3>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Klik camilan &amp; bintang sebanyak mungkin dalam 20 detik. Hindari bom!
          </p>
        </div>
        <div className="flex items-center gap-3 font-mono text-mono-md">
          <span className="px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-on-surface dark:border-dark-outline">
            Waktu: {timeLeft}s
          </span>
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-on-surface">
            Skor: {score}
          </span>
        </div>
      </div>

      <div className="relative h-56 sm:h-64 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border-2 border-light-on-surface dark:border-dark-outline overflow-hidden flex items-center justify-center">
        {!playing ? (
          <div className="text-center flex flex-col items-center gap-3 p-4">
            <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
              {timeLeft === 0 ? `Permainan selesai! Skor akhirmu ${score}.` : 'Siap mengumpulkan Koin Piara?'}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2"
            >
              {timeLeft === 0 ? 'Main Lagi' : 'Mulai Main'}
            </button>
          </div>
        ) : (
          targets.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => hitTarget(t)}
              style={{ left: `${t.left}%`, top: `${t.top}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-2 border-light-on-surface text-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            >
              {t.emoji}
            </button>
          ))
        )}
      </div>
    </div>
  );
}

function MemoryPiaraGame({ onFinish }) {
  const createDeck = () =>
    [...MEMORY_ICONS, ...MEMORY_ICONS]
      .sort(() => Math.random() - 0.5)
      .map((icon, idx) => ({ id: idx, icon, matched: false }));

  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [completed, setCompleted] = useState(false);

  const resetGame = () => {
    setCards(createDeck());
    setFlipped([]);
    setMoves(0);
    setCompleted(false);
  };

  const handleFlip = (index) => {
    if (completed || flipped.length === 2 || flipped.includes(index) || cards[index].matched) return;
    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nextFlipped;
      if (cards[a].icon === cards[b].icon) {
        const updated = cards.map((card, idx) =>
          idx === a || idx === b ? { ...card, matched: true } : card
        );
        setCards(updated);
        setFlipped([]);
        if (updated.every((c) => c.matched)) {
          setCompleted(true);
          const reward = Math.max(60, 160 - moves * 6);
          onFinish(reward, `Memori Piara selesai dalam ${moves + 1} langkah!`);
        }
      } else {
        setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  return (
    <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-lg flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Memori Piara
          </h3>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Cocokkan 6 pasang simbol peliharaan untuk mendapatkan bonus koin.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-mono-md px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-on-surface dark:border-dark-outline">
            Langkah: {moves}
          </span>
          <button
            type="button"
            onClick={resetGame}
            className="px-3 py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline text-label-sm hover:bg-light-surface-container-high"
          >
            Acak Ulang
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
        {cards.map((card, idx) => {
          const isOpen = card.matched || flipped.includes(idx);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(idx)}
              className={`h-16 rounded-DEFAULT border-2 border-b-4 border-light-on-surface dark:border-dark-outline flex items-center justify-center transition-all ${
                card.matched
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : isOpen
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container hover:bg-light-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {isOpen ? card.icon : 'help'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TokoGameView({
  coins,
  inventory,
  ownedThemes,
  activeTheme,
  onBuyItem,
  onBuyOrSelectTheme,
  onMiniGameReward,
}) {
  const [subTab, setSubTab] = useState('minigame');

  return (
    <section className="flex flex-col gap-gutter-lg" aria-label="Mini-game dan Toko Piara">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Mini-game &amp; Toko Piara
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Mainkan mini-game untuk mengumpulkan Koin Piara, lalu belanjakan di toko!
          </p>
        </div>

        <div className="inline-flex p-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline gap-1">
          <button
            type="button"
            onClick={() => setSubTab('minigame')}
            className={
              subTab === 'minigame'
                ? 'px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary'
                : 'px-4 py-1.5 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }
          >
            Mini-game
          </button>
          <button
            type="button"
            onClick={() => setSubTab('toko')}
            className={
              subTab === 'toko'
                ? 'px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary'
                : 'px-4 py-1.5 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }
          >
            Toko Perawatan
          </button>
        </div>
      </div>

      {subTab === 'minigame' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <CatchTreatGame onFinish={onMiniGameReward} />
          <MemoryPiaraGame onFinish={onMiniGameReward} />
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-lg">
          {/* Consumables */}
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-3">
              Camilan &amp; Perlengkapan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              {SHOP_ITEMS.map((item) => {
                const owned = inventory[item.id] || 0;
                const canAfford = coins >= item.price;
                return (
                  <div
                    key={item.id}
                    className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-md flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-11 h-11 rounded-DEFAULT bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline text-light-primary dark:text-dark-primary">
                          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                            {item.icon}
                          </span>
                        </span>
                        <div>
                          <div className="font-body text-title-md text-light-on-surface dark:text-dark-on-surface">
                            {item.name}
                          </div>
                          <div className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {item.category} • Dimiliki: {owned}
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
                        {formatCoins(item.price)} Koin
                      </span>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onBuyItem(item)}
                        className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2 disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        Beli
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Room Themes */}
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-3">
              Tema Kamar 2D
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              {ROOM_THEMES.map((theme) => {
                const isOwned = ownedThemes.includes(theme.id);
                const isActive = activeTheme === theme.id;
                const canAfford = coins >= theme.price;

                return (
                  <div
                    key={theme.id}
                    className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-md flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                          {theme.name}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-on-surface dark:border-dark-outline text-label-sm">
                          {theme.badge}
                        </span>
                      </div>
                      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {theme.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
                        {isOwned ? 'Dimiliki' : `${formatCoins(theme.price)} Koin`}
                      </span>
                      <button
                        type="button"
                        disabled={!isOwned && !canAfford}
                        onClick={() => onBuyOrSelectTheme(theme)}
                        className={`px-4 py-1.5 rounded-full border-2 border-b-4 border-light-on-surface text-label-lg active:translate-y-0.5 active:border-b-2 disabled:opacity-45 disabled:cursor-not-allowed ${
                          isActive
                            ? 'bg-light-primary-container text-light-on-primary-container'
                            : isOwned
                            ? 'bg-light-surface-container-high text-light-on-surface'
                            : 'bg-light-secondary-container text-light-on-secondary-container'
                        }`}
                      >
                        {isActive ? 'Dipakai' : isOwned ? 'Pakai Tema' : 'Beli Tema'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
