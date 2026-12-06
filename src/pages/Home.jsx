import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Gift, Heart, Mail, Milestone, Puzzle } from 'lucide-react';
import Page from '../components/Page';
import Button from '../components/Button';
import PhotoCard from '../components/PhotoCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { Sprig } from '../components/Decorations';
import { siteConfig } from '../data/siteConfig';
import { navigation } from '../data/navigation';
import { memories } from '../data/memories';
import { personalize } from '../utils/content';

const ICONS = { camera: Camera, journey: Milestone, quiz: Puzzle, heart: Heart, gift: Gift, letter: Mail };
const TILTS = [-5, 4, 5, -4];

export default function Home() {
  const { home } = siteConfig;
  const chapters = navigation.filter((item) => item.path !== '/');
  const photos = memories.filter((memory) => !memory.featured).slice(0, 4);
  const leftPhotos = photos.slice(0, 2);
  const rightPhotos = photos.slice(2, 4);

  return (
    <Page>
      <section className="container home-hero" aria-labelledby="home-heading">
        <div className="home-hero__text">
          <p className="eyebrow">{personalize(home.eyebrow)}</p>
          <h1 id="home-heading">{personalize(home.heading)}</h1>
          <p className="lead">{personalize(home.intro)}</p>
          <div className="button-row">
            <Button to="/memories" size="large">
              Begin With Our Memories
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button to="/letter" variant="secondary" size="large">
              Read My Letter
            </Button>
          </div>
        </div>

        {leftPhotos.length > 0 && (
          <div className="home-hero__photos home-hero__photos--left">
            {leftPhotos.map((memory, i) => (
              <PhotoCard key={memory.id} memory={memory} tilt={TILTS[i]} tape={i === 0} />
            ))}
          </div>
        )}
        {rightPhotos.length > 0 && (
          <div className="home-hero__photos home-hero__photos--right">
            {rightPhotos.map((memory, i) => (
              <PhotoCard key={memory.id} memory={memory} tilt={TILTS[i + 2]} tape={i === 1} />
            ))}
          </div>
        )}
      </section>

      <section className="container section" aria-labelledby="chapters-heading">
        <SectionHeading
          as="h2"
          id="chapters-heading"
          eyebrow="Inside this memory book"
          title="Six Little Chapters"
          subtitle="Read them in order, or wander wherever your heart takes you."
        />
        <ol className="chapters">
          {chapters.map((chapter, i) => {
            const Icon = ICONS[chapter.icon] ?? Heart;
            return (
              <Reveal as="li" key={chapter.path} delay={(i % 3) * 0.08}>
                <Link to={chapter.path} className="chapter-card">
                  <span className="chapter-card__top">
                    <span className="chapter-card__number">{String(i + 1).padStart(2, '0')}</span>
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="chapter-card__title">{chapter.title}</span>
                  <span className="chapter-card__blurb">{chapter.blurb}</span>
                  <span className="chapter-card__cta">
                    Open <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <Reveal as="section" className="home-note section" aria-label="A note">
        <div className="container home-note__inner">
          <Sprig className="home-note__sprig sway" style={{ '--rest': '-14deg' }} />
          <p className="home-note__text hand">{personalize(home.note)}</p>
          <Sprig className="home-note__sprig sway" style={{ '--rest': '14deg' }} />
        </div>
      </Reveal>
    </Page>
  );
}
