import React from 'react';
import { formatCoins } from '../data/pets';

export function Header({
  activeTab,
  onTabChange,
  coins,
  activePet,
  pets,
  onSelectPet,
  soundEnabled,
  onToggleSound,
  darkMode,
  onToggleDarkMode,
}) {
  const hunger = Math.round(activePet?.hunger ?? 82);
  const clean = Math.round(activePet?.hygiene ?? 88);
  const happy = Math.round(activePet?.happiness ?? 90);
  const energy = Math.round(activePet?.energy ?? 74);

  const gauges = [
    { label: 'Lapar', value: hunger, lowAt: 30, icon: 'restaurant', color: 'text-light-primary dark:text-dark-primary' },
    { label: 'Bersih', value: clean, lowAt: 30, icon: 'clean_hands', color: 'text-light-tertiary dark:text-dark-tertiary' },
    { label: 'Senang', value: happy, lowAt: 30, icon: 'sentiment_very_satisfied', color: 'text-light-secondary dark:text-dark-secondary' },
    { label: 'Energi', value: energy, lowAt: 25, icon: 'bolt', color: 'text-light-primary-container dark:text-dark-primary' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b-2 border-light-on-surface dark:border-dark-outline shadow-sm">
      <div className="max-w-5xl mx-auto px-3 sm:px-gutter-lg py-2.5 flex flex-col gap-2">
        {/* Row 1: Brand + Coins | Action Icons */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onTabChange('ruang-utama')}
              className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT bg-light-primary text-light-on-primary border-2 border-light-on-surface dark:border-dark-on-surface">
                <span
                  className="material-symbols-outlined text-title-md"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  pets
                </span>
              </span>
              <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Piara
              </span>
            </button>

            <span
              role="status"
              aria-label="Koin Piara"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-on-surface dark:border-dark-on-surface"
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                monetization_on
              </span>
              <span className="font-mono text-mono-md tabular-nums">
                {formatCoins(coins)}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onTabChange(activeTab === 'toko-game' ? 'ruang-utama' : 'toko-game')}
              aria-label="Mini-game dan Toko"
              title="Mini-game & Toko"
              className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-b-4 border-light-on-surface dark:border-dark-outline transition-transform duration-state-change active:translate-y-0.5 active:border-b-2 ${
                activeTab === 'toko-game'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                storefront
              </span>
            </button>

            <button
              type="button"
              onClick={() => onTabChange(activeTab === 'adopsi' ? 'ruang-utama' : 'adopsi')}
              aria-label="Adopsi peliharaan"
              title="Adopsi"
              className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-b-4 border-light-on-surface dark:border-dark-outline transition-transform duration-state-change active:translate-y-0.5 active:border-b-2 ${
                activeTab === 'adopsi'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                favorite
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Mode terang' : 'Mode gelap'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border-2 border-b-4 border-light-on-surface dark:border-dark-outline transition-transform duration-state-change active:translate-y-0.5 active:border-b-2"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {darkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label="Pengaturan suara"
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border-2 border-b-4 border-light-on-surface dark:border-dark-outline transition-transform duration-state-change active:translate-y-0.5 active:border-b-2"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {soundEnabled ? 'volume_up' : 'volume_off'}
              </span>
            </button>
          </div>
        </div>

        {/* Row 2: Pet Switcher + Level | 4 Equal Status Gauges */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <div className="flex items-center justify-between sm:justify-start gap-2">
            <div
              className="inline-flex p-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline gap-0.5 overflow-x-auto max-w-full"
              role="group"
              aria-label="Pilih peliharaan"
            >
              {Object.values(pets).map((p) => {
                const isSelected = p.id === activePet?.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectPet(p.id)}
                    className={
                      isSelected
                        ? 'px-3 py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary whitespace-nowrap transition-colors duration-state-change'
                        : 'px-3 py-0.5 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface whitespace-nowrap transition-colors duration-state-change'
                    }
                  >
                    <span className="font-body text-label-sm">{p.name}</span>
                  </button>
                );
              })}
            </div>

            <span
              role="status"
              className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-on-surface dark:border-dark-on-surface shrink-0"
            >
              <span className="font-body text-label-sm tabular-nums">Lv.{activePet?.level ?? 1}</span>
            </span>
          </div>

          <div
            className="grid grid-cols-4 gap-1.5 sm:gap-2"
            role="region"
            aria-label="Status peliharaan"
          >
            {gauges.map((g) => {
              const isLow = g.value < g.lowAt;
              return (
                <div
                  key={g.label}
                  className="flex items-center justify-center gap-1 px-2 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border-2 border-light-on-surface dark:border-dark-outline"
                >
                  <span
                    className={`material-symbols-outlined text-title-sm sm:text-title-md ${g.color}`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    {g.icon}
                  </span>
                  <span className="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hidden md:inline">
                    {g.label}
                  </span>
                  <span
                    className={`font-mono text-label-sm tabular-nums ${
                      isLow
                        ? 'text-light-error dark:text-dark-error'
                        : 'text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {g.value}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
