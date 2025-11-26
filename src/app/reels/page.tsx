import ReelsView from '@/components/ReelsView';
import ReelsNav from '@/components/ReelsNav';
import { mockReels } from '@/data/mockReels';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reels | Social Wardrobe',
  description: 'Discover fashion reels and style inspiration',
};

export default function ReelsPage() {
  return (
    <>
      <ReelsNav />
      <ReelsView reels={mockReels} />
    </>
  );
}


