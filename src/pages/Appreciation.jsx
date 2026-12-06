import { useState } from 'react';
import { Heart } from 'lucide-react';
import Page from '../components/Page';
import SectionHeading from '../components/SectionHeading';
import AppreciationCard from '../components/AppreciationCard';
import EmptyState from '../components/EmptyState';
import ChapterLink from '../components/ChapterLink';
import Reveal from '../components/Reveal';
import { appreciationMessages } from '../data/appreciationMessages';

export default function Appreciation() {
  const [openIds, setOpenIds] = useState(() => new Set());

  const toggle = (id) =>
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <Page title="Things I Don't Say Enough">
      <div className="container">
        <SectionHeading
          eyebrow="Chapter four"
          title="Things I Don't Say Enough"
          subtitle="Some feelings are difficult to express, but they deserve to be said."
        />

        {appreciationMessages.length === 0 ? (
          <EmptyState icon={Heart} title="Words of thanks will live here">
            <p>
              Write your messages in <code>src/data/appreciationMessages.js</code>.
            </p>
          </EmptyState>
        ) : (
          <>
            <p className="appreciation__hint">Open each note to read what is inside.</p>
            <ul className="appreciation-grid">
              {appreciationMessages.map((item, i) => (
                <Reveal as="li" key={item.id} delay={(i % 2) * 0.08}>
                  <AppreciationCard
                    item={item}
                    number={i + 1}
                    open={openIds.has(item.id)}
                    onToggle={() => toggle(item.id)}
                  />
                </Reveal>
              ))}
            </ul>
          </>
        )}

        <ChapterLink />
      </div>
    </Page>
  );
}
