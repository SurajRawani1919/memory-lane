import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import Page from '../components/Page';
import SectionHeading from '../components/SectionHeading';
import MemoryCard from '../components/MemoryCard';
import PhotoCard from '../components/PhotoCard';
import PhotoLightbox from '../components/PhotoLightbox';
import EmptyState from '../components/EmptyState';
import ChapterLink from '../components/ChapterLink';
import Reveal from '../components/Reveal';
import { memories } from '../data/memories';

const ALL = 'All';
const TILTS = [-2, 1.5, -1, 2, -1.5, 1];

export default function Memories() {
  const [category, setCategory] = useState(ALL);
  // The lightbox remembers which list it was opened from, and the position in it.
  const [lightbox, setLightbox] = useState(null);

  const featured = useMemo(() => memories.find((memory) => memory.featured), []);
  const gallery = useMemo(() => memories.filter((memory) => memory !== featured), [featured]);
  const categories = useMemo(() => [ALL, ...new Set(gallery.map((memory) => memory.category).filter(Boolean))], [gallery]);
  const visible = category === ALL ? gallery : gallery.filter((memory) => memory.category === category);

  return (
    <Page title="Our Beautiful Memories">
      <div className="container">
        <SectionHeading
          eyebrow="Chapter one"
          title="Our Beautiful Memories"
          subtitle="A collection of moments I wish I could relive a thousand times."
        />

        {memories.length === 0 ? (
          <EmptyState icon={Camera} title="The album is waiting for its first photograph">
            <p>
              Add your family photos to <code>public/images/memories</code> and list them in{' '}
              <code>src/data/memories.js</code>. They will appear here as soon as you do.
            </p>
          </EmptyState>
        ) : (
          <>
            {featured && (
              <Reveal>
                <MemoryCard memory={featured} onOpen={() => setLightbox({ items: [featured, ...gallery], index: 0 })} />
              </Reveal>
            )}

            {gallery.length > 0 && (
              <section className="section" aria-labelledby="gallery-heading">
                <h2 id="gallery-heading" className="gallery__heading">
                  The Album
                </h2>

                {categories.length > 2 && (
                  <div className="filters" role="group" aria-label="Filter photos by category">
                    {categories.map((name) => (
                      <button
                        key={name}
                        type="button"
                        className={`filters__chip ${name === category ? 'is-active' : ''}`}
                        aria-pressed={name === category}
                        onClick={() => setCategory(name)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                )}

                <p className="visually-hidden" aria-live="polite">
                  Showing {visible.length} {visible.length === 1 ? 'photo' : 'photos'}
                </p>

                <ul className="gallery">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((memory, i) => (
                      <motion.li
                        key={memory.id}
                        layout
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <PhotoCard
                          memory={memory}
                          tilt={TILTS[gallery.indexOf(memory) % TILTS.length]}
                          tape={gallery.indexOf(memory) % 3 === 0}
                          onOpen={() => setLightbox({ items: visible, index: i })}
                        />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </section>
            )}
          </>
        )}

        <ChapterLink />
      </div>

      <AnimatePresence>
        {lightbox && (
          <PhotoLightbox
            items={lightbox.items}
            index={lightbox.index}
            onChange={(index) => setLightbox((current) => current && { ...current, index })}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </Page>
  );
}
