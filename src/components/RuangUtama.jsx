import React, { useState } from 'react';
import { getPetMood } from '../data/pets';
import { HabitatBackground, PetArtwork } from './PetArtwork';

const ROOMS = [
  { id: 0, name: 'Dapur', icon: 'restaurant' },
  { id: 1, name: 'Kamar Mandi', icon: 'bathtub' },
  { id: 2, name: 'Ruang Main', icon: 'sports_esports' },
  { id: 3, name: 'Kamar Tidur', icon: 'bedtime' },
];

export function RuangUtama({
  pets,
  activePetId,
  inventory,
  activeTheme,
  customSpeech,
  onGreetPet,
  onCareAction,
  onUseItem,
  onGoToShop,
}) {
  const [roomIdx, setRoomIdx] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [particles, setParticles] = useState([]);

  const pet = pets[activePetId] || Object.values(pets)[0];
  const mood = getPetMood(pet);
  const currentRoom = ROOMS[roomIdx];

  const defaultRoomSpeech =
    roomIdx === 0
      ? pet.hunger < 50
        ? 'Lapar nih! Kasih aku camilan ikan panggang dong!'
        : 'Dapur wangi banget! Mau ngemil apa hari ini?'
      : roomIdx === 1
      ? pet.hygiene < 50
        ? 'Badanku lengket nih, ayo mandi gelembung!'
        : 'Gelembung sabun selalu bikin badanku segar!'
      : roomIdx === 2
      ? 'Ayo main bareng atau buka Mini-game untuk cari koin!'
      : pet.isSleeping
      ? `${pet.name} sedang tidur pulas... Zzz.`
      : 'Kasurnya empuk sekali... Lampu bisa dimatikan saat tidur.';

  const speechText = customSpeech || (pet.isSleeping ? mood.speech : defaultRoomSpeech);

  const spawnParticle = (emoji) => {
    const id = Date.now() + Math.random();
    const offset = Math.round((Math.random() - 0.5) * 90);
    setParticles((prev) => [...prev.slice(-5), { id, emoji, offset }]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 1100);
  };

  const triggerHop = (emoji = '💚') => {
    setIsHopping(false);
    requestAnimationFrame(() => setIsHopping(true));
    spawnParticle(emoji);
    setTimeout(() => setIsHopping(false), 450);
  };

  const handleAvatarClick = () => {
    triggerHop(pet.isSleeping ? '💤' : '💚');
    onGreetPet();
  };

  const handlePrevRoom = () => {
    setRoomIdx((prev) => (prev - 1 + ROOMS.length) % ROOMS.length);
  };

  const handleNextRoom = () => {
    setRoomIdx((prev) => (prev + 1) % ROOMS.length);
  };

  const handleAction = (type, emoji) => {
    triggerHop(emoji);
    onCareAction(type);
  };

  const handleDropOnPet = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const actionType = e.dataTransfer.getData('text/plain');
    if (actionType === 'feed') handleAction('feed', '🐟');
    else if (actionType === 'bath') handleAction('bath', '🫧');
    else if (actionType === 'play') handleAction('play', '🎾');
  };

  const showNightOverlay = pet.isSleeping || (roomIdx === 3 && activeTheme === 'malam');

  return (
    <div className="flex-1 flex flex-col gap-3 sm:gap-gutter-md justify-between">
      {/* Full-Width Interactive Room */}
      <section
        id="room-stage"
        className="relative flex-1 rounded-xl overflow-hidden border-2 border-b-4 border-light-on-surface dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low min-h-[360px] sm:min-h-[420px] flex flex-col justify-between p-3 sm:p-gutter-lg shadow-md transition-colors duration-surface-enter"
        aria-label="Ruangan peliharaan"
      >
        <HabitatBackground roomIdx={roomIdx} theme={activeTheme} isSleeping={pet.isSleeping} />
        {showNightOverlay && (
          <div className="absolute inset-0 bg-dark-surface opacity-45 pointer-events-none z-10" />
        )}

        {/* Room Header: Prev | Title | Next */}
        <div className="relative z-20 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handlePrevRoom}
            aria-label="Ruangan sebelumnya"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border-2 border-b-4 border-light-on-surface dark:border-dark-outline transition-transform duration-state-change hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline shadow-sm">
            <span
              className="material-symbols-outlined text-title-md sm:text-title-lg text-light-primary dark:text-dark-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              {currentRoom.icon}
            </span>
            <h1 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {currentRoom.name}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleNextRoom}
            aria-label="Ruangan berikutnya"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border-2 border-b-4 border-light-on-surface dark:border-dark-outline transition-transform duration-state-change hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>

        {/* Centered 2D Pet Character Standing on Floor (Click or Drop Target) */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDropOnPet}
          className="relative z-20 flex-1 flex flex-col items-center justify-end pt-3 pb-2 sm:pb-gutter-sm gap-2"
        >
          {/* Speech Bubble right above pet */}
          <div className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-DEFAULT sm:rounded-full bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-high/95 backdrop-blur-sm border-2 border-light-on-surface dark:border-dark-outline max-w-xs sm:max-w-md shadow-sm text-center">
            <p className="font-body text-label-sm sm:text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
              {speechText}
            </p>
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-r-2 border-b-2 border-light-on-surface dark:border-dark-outline"
            />
          </div>
          {/* Floating Particles */}
          <div className="relative h-0 w-full flex justify-center pointer-events-none">
            {particles.map((p) => (
              <span
                key={p.id}
                className="absolute -top-6 text-2xl animate-float-up select-none"
                style={{ marginLeft: `${p.offset}px` }}
              >
                {p.emoji}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAvatarClick}
            aria-label={`Elus ${pet.name}`}
            className={`relative flex flex-col items-center bg-transparent border-0 p-0 cursor-pointer transition-transform duration-state-change hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg ${
              isHopping ? 'animate-pet-hop' : 'animate-pet-breathe'
            } ${isDragOver ? 'scale-110 drop-shadow-xl' : ''}`}
          >
            <PetArtwork
              petId={pet.id}
              mood={mood.label}
              isSleeping={pet.isSleeping}
              className="w-40 h-40 sm:w-56 sm:h-56 drop-shadow-md"
            />
            <span aria-hidden="true" className="w-28 sm:w-40 h-3.5 sm:h-4 rounded-full bg-light-on-surface opacity-20 -mt-2 sm:-mt-3" />
          </button>
        </div>

        {/* Room Quick Dots / Tabs */}
        <div className="relative z-20 flex justify-center">
          <div
            className="inline-flex justify-center p-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline gap-0.5 sm:gap-1 max-w-full overflow-x-auto"
            role="tablist"
            aria-label="Pilih ruangan"
          >
            {ROOMS.map((room) => {
              const isSelected = roomIdx === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setRoomIdx(room.id)}
                  className={
                    isSelected
                      ? 'px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-light-primary text-light-on-primary transition-colors duration-state-change whitespace-nowrap'
                      : 'px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap'
                  }
                >
                  <span className="font-body text-label-sm sm:text-label-lg">{room.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pou-Style Bottom Room Action & Item Tray */}
      <section
        className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-3 sm:p-gutter-md"
        aria-label="Baki item ruangan"
      >
        {/* Dapur Tray */}
        {roomIdx === 0 && (
          <div className="flex flex-col items-center gap-2 sm:gap-gutter-sm">
            <div className="w-full grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-gutter-md">
              <button
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', 'feed')}
                disabled={pet.isSleeping}
                onClick={() => handleAction('feed', '🐟')}
                className="select-none cursor-pointer sm:cursor-grab active:cursor-grabbing inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border-2 border-b-4 border-light-on-surface dark:border-dark-outline hover:-translate-y-0.5 transition-transform duration-state-change disabled:opacity-45"
              >
                <span className="text-xl sm:text-2xl" aria-hidden="true">🐟</span>
                <span className="font-body text-label-sm sm:text-label-lg truncate">Ikan</span>
                <span className="font-mono text-label-sm px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container">
                  +20
                </span>
              </button>

              <button
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', 'feed')}
                disabled={pet.isSleeping || (inventory.wortel || 0) <= 0}
                onClick={() => {
                  triggerHop('🥕');
                  onUseItem({
                    id: 'wortel',
                    name: 'Wortel Segar',
                    category: 'Makanan',
                    effects: { hunger: 25, happiness: 8, energy: 12, xp: 12 },
                  });
                }}
                className="select-none cursor-pointer sm:cursor-grab active:cursor-grabbing inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border-2 border-b-4 border-light-on-surface dark:border-dark-outline hover:-translate-y-0.5 transition-transform duration-state-change disabled:opacity-45"
              >
                <span className="text-xl sm:text-2xl" aria-hidden="true">🥕</span>
                <span className="font-body text-label-sm sm:text-label-lg truncate">Wortel</span>
                <span className="font-mono text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-on-surface dark:border-dark-outline">
                  x{inventory.wortel || 0}
                </span>
              </button>

              <button
                type="button"
                onClick={onGoToShop}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-surface text-label-sm sm:text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span>Toko Makanan</span>
              </button>
            </div>
            <p className="text-label-sm text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Ketuk item untuk memberi {pet.name} makan.
            </p>
          </div>
        )}

        {/* Kamar Mandi Tray */}
        {roomIdx === 1 && (
          <div className="flex flex-col items-center gap-2 sm:gap-gutter-sm">
            <div className="w-full grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-gutter-md">
              <button
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', 'bath')}
                disabled={pet.isSleeping}
                onClick={() => handleAction('bath', '🫧')}
                className="select-none cursor-pointer sm:cursor-grab active:cursor-grabbing inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border-2 border-b-4 border-light-on-surface hover:-translate-y-0.5 transition-transform duration-state-change disabled:opacity-45"
              >
                <span className="text-xl sm:text-2xl" aria-hidden="true">🫧</span>
                <span className="font-body text-label-sm sm:text-label-lg truncate">Sabun</span>
                <span className="font-mono text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-lowest text-light-on-surface">
                  +28
                </span>
              </button>

              <button
                type="button"
                disabled={pet.isSleeping || (inventory.sabun || 0) <= 0}
                onClick={() => {
                  triggerHop('🚿');
                  onUseItem({
                    id: 'sabun',
                    name: 'Sabun Wangi',
                    category: 'Perawatan',
                    effects: { hygiene: 40, happiness: 10, xp: 15 },
                  });
                }}
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border-2 border-b-4 border-light-on-surface dark:border-dark-outline hover:-translate-y-0.5 transition-transform duration-state-change disabled:opacity-45"
              >
                <span className="text-xl sm:text-2xl" aria-hidden="true">🚿</span>
                <span className="font-body text-label-sm sm:text-label-lg truncate">Wangi</span>
                <span className="font-mono text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-on-surface dark:border-dark-outline">
                  x{inventory.sabun || 0}
                </span>
              </button>
            </div>
            <p className="text-label-sm text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Ketuk sabun agar {pet.name} kembali bersih dan wangi.
            </p>
          </div>
        )}

        {/* Ruang Main Tray */}
        {roomIdx === 2 && (
          <div className="flex flex-col items-center gap-2 sm:gap-gutter-sm">
            <div className="w-full grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-gutter-md">
              <button
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', 'play')}
                disabled={pet.isSleeping}
                onClick={() => handleAction('play', '🎾')}
                className="select-none cursor-pointer sm:cursor-grab active:cursor-grabbing inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-surface hover:-translate-y-0.5 transition-transform duration-state-change disabled:opacity-45"
              >
                <span className="text-xl sm:text-2xl" aria-hidden="true">🎾</span>
                <span className="font-body text-label-sm sm:text-label-lg truncate">Main Bola</span>
                <span className="font-mono text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-lowest text-light-on-surface">
                  +22
                </span>
              </button>

              <button
                type="button"
                onClick={onGoToShop}
                className="inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2 rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface text-label-sm sm:text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  stadia_controller
                </span>
                <span className="truncate">Mini-game</span>
              </button>
            </div>
            <p className="text-label-sm text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Ajak {pet.name} bermain bola atau mainkan Mini-game untuk mencari Koin Piara!
            </p>
          </div>
        )}

        {/* Kamar Tidur Tray */}
        {roomIdx === 3 && (
          <div className="flex flex-col items-center gap-2 sm:gap-gutter-sm">
            <div className="w-full grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-gutter-md">
              <button
                type="button"
                onClick={() => handleAction('sleep', pet.isSleeping ? '☀️' : '🌙')}
                className="inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2 rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface text-label-sm sm:text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {pet.isSleeping ? 'wb_sunny' : 'bedtime'}
                </span>
                <span className="truncate">{pet.isSleeping ? 'Bangunkan' : 'Tidur'}</span>
              </button>

              <button
                type="button"
                disabled={pet.isSleeping || (inventory.ramuan || 0) <= 0}
                onClick={() => {
                  triggerHop('🍵');
                  onUseItem({
                    id: 'ramuan',
                    name: 'Teh Herbal Hangat',
                    category: 'Energi',
                    effects: { energy: 42, happiness: 10, xp: 12 },
                  });
                }}
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border-2 border-b-4 border-light-on-surface dark:border-dark-outline hover:-translate-y-0.5 transition-transform duration-state-change disabled:opacity-45"
              >
                <span className="text-xl sm:text-2xl" aria-hidden="true">🍵</span>
                <span className="font-body text-label-sm sm:text-label-lg truncate">Teh Herbal</span>
                <span className="font-mono text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-on-surface dark:border-dark-outline">
                  x{inventory.ramuan || 0}
                </span>
              </button>
            </div>
            <p className="text-label-sm text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Saat lampu dimatikan, energi {pet.name} akan pulih secara perlahan.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
