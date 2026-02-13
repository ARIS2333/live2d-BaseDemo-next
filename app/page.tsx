import Live2DLoader from '@/components/Live2DLoader';
import Live2DSidebar from '@/components/Live2DSidebar';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-row items-center justify-center bg-gray-100 p-8">
      {/* 1. Inject the scripts */}
      <Live2DLoader />

      {/* 2. Display the Sidebar (which contains the Canvas) */}
      <div className="h-[600px] flex shadow-2xl rounded-2xl overflow-hidden bg-white">
        <div className="p-8 flex items-center justify-center w-96 text-gray-500">
           Main Content Area (Example)
        </div>
        <Live2DSidebar />
      </div>
    </main>
  );
}