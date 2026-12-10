import React from 'react';
import { formatCoins, getPetMood } from '../data/pets';
import { PetArtwork } from './PetArtwork';

export function BerandaView({
  pets,
  coins,
  quests,
  soundEnabled,
  darkMode,
  onToggleSound,
  onToggleDarkMode,
  onVisitPet,
  onNavigate,
  onResetData,
}) {
  const petList = Object.values(pets);
  const highestLevel = Math.max(...petList.map((p) => p.level));
  const completedQuests = quests.filter((q) => q.claimed).length;

  return (
    <section className="flex flex-col gap-gutter-lg" aria-label="Beranda Piara">
      {/* Hero Banner */}
      <div className="rounded-xl bg-light-primary-container text-light-on-primary-container border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg">
            Selamat Datang di Piara!
          </h1>
          <p className="font-body text-body-lg max-w-xl opacity-95">
            Rawat peliharaan virtualmu, kumpulkan Koin Piara lewat mini-game, dan hiasi kamar mereka.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('ruang-utama')}
              className="px-5 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-b-4 border-light-on-surface text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2"
            >
              Ke Ruang Utama
            </button>
            <button
              type="button"
              onClick={() => onNavigate('toko-game')}
              className="px-5 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-surface text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2"
            >
              Main Mini-game
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border-2 border-light-on-surface px-4 py-3 text-center">
            <div className="font-mono text-headline-md font-bold">{petList.length}</div>
            <div className="text-label-sm">Peliharaan</div>
          </div>
          <div className="rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border-2 border-light-on-surface px-4 py-3 text-center">
            <div className="font-mono text-headline-md font-bold">Lv.{highestLevel}</div>
            <div className="text-label-sm">Tertinggi</div>
          </div>
          <div className="rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border-2 border-light-on-surface px-4 py-3 text-center">
            <div className="font-mono text-headline-md font-bold">
              {completedQuests}/{quests.length}
            </div>
            <div className="text-label-sm">Misi</div>
          </div>
        </div>
      </div>

      {/* My Pets Summary */}
      <div>
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-3">
          Sahabat Peliharaanmu
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {petList.map((pet) => {
            const mood = getPetMood(pet);
            return (
              <div
                key={pet.id}
                className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-md flex items-center gap-gutter-md"
              >
                <div className="rounded-DEFAULT bg-light-surface-container-low dark:bg-dark-surface-container border border-light-on-surface dark:border-dark-outline p-2 shrink-0">
                  <PetArtwork petId={pet.id} mood={mood.label} isSleeping={pet.isSleeping} className="w-20 h-20" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
                      {pet.name}
                    </h3>
                    <span className="font-mono text-label-sm px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container">
                      Lv.{pet.level}
                    </span>
                  </div>
                  <p className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {pet.species} • {mood.label}
                  </p>
                  <button
                    type="button"
                    onClick={() => onVisitPet(pet.id)}
                    className="mt-2 px-3 py-1 rounded-full bg-light-primary text-light-on-primary text-label-sm border border-light-on-surface hover:brightness-105"
                  >
                    Rawat Sekarang
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Settings & Data */}
      <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Pengaturan &amp; Penyimpanan
          </h2>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Progresmu ({formatCoins(coins)} Koin) tersimpan otomatis di browser ini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            className="px-4 py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline text-label-lg"
          >
            Suara: {soundEnabled ? 'Aktif' : 'Mati'}
          </button>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="px-4 py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline text-label-lg"
          >
            Tema: {darkMode ? 'Gelap' : 'Terang'}
          </button>
          <button
            type="button"
            onClick={onResetData}
            className="px-4 py-2 rounded-full bg-light-error-container text-light-on-error-container border-2 border-light-error text-label-lg hover:brightness-95"
          >
            Reset Progres
          </button>
        </div>
      </div>
    </section>
  );
}
