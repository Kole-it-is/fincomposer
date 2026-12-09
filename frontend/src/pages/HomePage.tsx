import HeroCard from '../components/home/HeroCard';
import MoodFlow from '../components/home/MoodFlow';
import PlaylistGrid from '../components/home/PlaylistGrid';

export default function HomePage() {
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        <HeroCard />
        <MoodFlow />
      </div>
      <PlaylistGrid />
    </>
  );
}
