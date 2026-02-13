import Live2DLoader from '@/components/Live2DLoader';
import Live2DSidebar from '@/components/Live2DSidebar';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Live2DLoader />
      <Live2DSidebar />
    </main>
  );
}