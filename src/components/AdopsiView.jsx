import React from 'react';
import { ADOPTABLE_CATALOG, formatCoins } from '../data/pets';
import { PetArtwork } from './PetArtwork';

export function AdopsiView({ pets, coins, onAdoptPet, onVisitPet }) {
  return (
    <section className="flex flex-col gap-gutter-lg" aria-label="Pusat Adopsi Piara">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Pusat Adopsi Piara
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Temukan sahabat baru untuk menemani Zowski dan Mochi di Ruang Utama.
          </p>
        </div>
        <div className="px-4 py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-light-on-surface dark:border-dark-outline text-label-lg">
          Total Sahabat: <span className="font-mono font-bold">{Object.keys(pets).length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {ADOPTABLE_CATALOG.map((candidate) => {
          const isAdopted = Boolean(pets[candidate.id]);
          const canAfford = coins >= candidate.fee;

          return (
            <article
              key={candidate.id}
              className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-b-4 border-light-on-surface dark:border-dark-outline p-gutter-lg flex flex-col sm:flex-row items-center gap-gutter-md"
            >
              <div className="shrink-0 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border-2 border-light-on-surface dark:border-dark-outline p-3">
                <PetArtwork petId={candidate.id} mood="Ceria" className="w-32 h-32" />
              </div>

              <div className="flex-1 flex flex-col gap-2 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {candidate.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container border border-light-on-surface text-label-sm">
                    {candidate.species}
                  </span>
                </div>

                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {candidate.description}
                </p>

                <div className="flex flex-wrap justify-center sm:justify-start gap-2 text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span className="px-2.5 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container-high">
                    Sifat: {candidate.personality}
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container-high">
                    Favorit: {candidate.favoriteFood}
                  </span>
                </div>

                <div className="pt-2 flex items-center justify-center sm:justify-between gap-3">
                  {isAdopted ? (
                    <>
                      <span className="inline-flex items-center gap-1 text-label-lg text-light-primary dark:text-dark-primary">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          check_circle
                        </span>
                        Sudah Diadopsi
                      </span>
                      <button
                        type="button"
                        onClick={() => onVisitPet(candidate.id)}
                        className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary border-2 border-b-4 border-light-on-surface text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2"
                      >
                        Kunjungi Kamar
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
                        {formatCoins(candidate.fee)} Koin
                      </span>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onAdoptPet(candidate)}
                        className="px-5 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-b-4 border-light-on-surface text-label-lg hover:brightness-105 active:translate-y-0.5 active:border-b-2 disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        {canAfford ? 'Adopsi Sekarang' : 'Koin Kurang'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
