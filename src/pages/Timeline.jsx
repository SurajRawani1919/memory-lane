import { Milestone } from 'lucide-react';
import Page from '../components/Page';
import SectionHeading from '../components/SectionHeading';
import TimelineItem from '../components/TimelineItem';
import EmptyState from '../components/EmptyState';
import ChapterLink from '../components/ChapterLink';
import { timeline } from '../data/timeline';

export default function Timeline() {
  return (
    <Page title="Our Journey Together">
      <div className="container">
        <SectionHeading
          eyebrow="Chapter two"
          title="Our Journey Together"
          subtitle="Every little moment became part of a beautiful story."
        />

        {timeline.length === 0 ? (
          <EmptyState icon={Milestone} title="Our story is ready to be written">
            <p>
              Add the moments that matter to <code>src/data/timeline.js</code> and they will appear here, one after
              another.
            </p>
          </EmptyState>
        ) : (
          <ol className="timeline">
            {timeline.map((entry) => (
              <TimelineItem key={entry.id} entry={entry} />
            ))}
          </ol>
        )}

        {timeline.length > 0 && <p className="timeline__end">…and the story continues</p>}

        <ChapterLink />
      </div>
    </Page>
  );
}
