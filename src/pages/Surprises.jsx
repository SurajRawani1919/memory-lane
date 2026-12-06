import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Gift, RotateCcw } from 'lucide-react';
import Page from '../components/Page';
import SectionHeading from '../components/SectionHeading';
import SurpriseEnvelope from '../components/SurpriseEnvelope';
import Modal from '../components/Modal';
import Button from '../components/Button';
import HeartBurst from '../components/HeartBurst';
import EmptyState from '../components/EmptyState';
import ChapterLink from '../components/ChapterLink';
import Reveal from '../components/Reveal';
import { surpriseMessages } from '../data/surpriseMessages';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { personalize } from '../utils/content';

const OPENING_TIME = 750; // ms: lets the flap finish lifting before the note appears

export default function Surprises() {
  const [savedIds, setSavedIds] = useLocalStorage('surprises-opened', []);
  const [openingId, setOpeningId] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const validIds = surpriseMessages.map((surprise) => surprise.id);
  const openedIds = Array.isArray(savedIds) ? savedIds.filter((id) => validIds.includes(id)) : [];
  const active = surpriseMessages.find((surprise) => surprise.id === activeId);
  const total = surpriseMessages.length;
  const allFound = total > 0 && openedIds.length === total;

  const open = (id) => {
    if (openingId) return;
    if (openedIds.includes(id)) {
      setActiveId(id);
      return;
    }
    setOpeningId(id);
    timer.current = setTimeout(() => {
      setSavedIds((ids) => {
        const list = Array.isArray(ids) ? ids : [];
        return list.includes(id) ? list : [...list, id];
      });
      setActiveId(id);
      setOpeningId(null);
    }, OPENING_TIME);
  };

  return (
    <Page title="A Few Little Surprises">
      <div className="container">
        <SectionHeading
          eyebrow="Chapter five"
          title="A Few Little Surprises"
          subtitle="Because some beautiful things are worth discovering."
        />

        {total === 0 ? (
          <EmptyState icon={Gift} title="The surprises are still being wrapped">
            <p>
              Add your hidden notes to <code>src/data/surpriseMessages.js</code>.
            </p>
          </EmptyState>
        ) : (
          <>
            <p className="surprises__count" aria-live="polite">
              {allFound
                ? 'You found every one of them ♥'
                : `${openedIds.length} of ${total} surprises discovered`}
            </p>

            <ul className="surprises-grid">
              {surpriseMessages.map((surprise, i) => (
                <Reveal as="li" key={surprise.id} delay={(i % 3) * 0.08}>
                  <SurpriseEnvelope
                    surprise={surprise}
                    opened={openedIds.includes(surprise.id)}
                    opening={openingId === surprise.id}
                    onOpen={() => open(surprise.id)}
                  />
                </Reveal>
              ))}
            </ul>

            {openedIds.length > 0 && (
              <div className="button-row surprises__reset">
                <Button variant="ghost" onClick={() => setSavedIds([])}>
                  <RotateCcw size={15} aria-hidden="true" />
                  Seal the envelopes again
                </Button>
              </div>
            )}
          </>
        )}

        <ChapterLink />
      </div>

      <AnimatePresence>
        {active && (
          <Modal onClose={() => setActiveId(null)} labelledBy="surprise-title" className="note">
            <HeartBurst />
            <p className="eyebrow" id="surprise-title">
              {personalize(active.title)}
            </p>
            <p className="note__message hand">{personalize(active.message)}</p>
            <Button variant="secondary" onClick={() => setActiveId(null)} data-autofocus>
              Close and keep it safe
            </Button>
          </Modal>
        )}
      </AnimatePresence>
    </Page>
  );
}
