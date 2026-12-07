import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ChatbotWidget } from './components/ChatbotWidget';
import { ClosingSection } from './components/ClosingSection';
import { CollectionSection } from './components/CollectionSection';
import { FallingSerumCanvas } from './components/FallingSerumCanvas';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MusicFloatingControl } from './components/MusicFloatingControl';
import { OrderSection } from './components/OrderSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { StickyQuotesSection } from './components/StickyQuotesSection';
import { MEDIA } from './data/media';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { usePreferredLanguage } from './hooks/usePreferredLanguage';
import { VideoCoordinatorProvider } from './hooks/useVideoCoordinator';
import { distributeVideos } from './utils/videoDistribution';

export default function App() {
  const { lang, setLang } = usePreferredLanguage();
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState<string | null>(null);
  const { isPlaying, togglePlay, currentTime } = useAmbientAudio(chatbotOpen);

  const videoPlan = useMemo(() => distributeVideos(MEDIA.videos), []);

  const handlePrefillOrder = (productLabel: string) => {
    setSelectedProductForOrder(productLabel);
    const target = document.getElementById('commander');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <VideoCoordinatorProvider>
      <div className="relative min-h-screen bg-[#421525] text-[#FEFEFE]">
        <ScrollProgressBar />
        <FallingSerumCanvas />

        <Header
          lang={lang}
          onChangeLang={setLang}
          isMusicPlaying={isPlaying}
          onToggleMusic={() => void togglePlay()}
        />

        <main>
          <HeroSection lang={lang} videoSrc={videoPlan.slots.hero} />

          <StickyQuotesSection
            lang={lang}
            videoSrc={videoPlan.slots.quotes}
            interludes={videoPlan.interludes}
          />

          <AboutSection lang={lang} />

          <CollectionSection
            lang={lang}
            collectionVideoSrc={videoPlan.slots.collection}
            ritualVideoSrc={videoPlan.slots.rituals}
            onPrefillOrder={handlePrefillOrder}
          />

          <OrderSection
            lang={lang}
            preselectedProduct={selectedProductForOrder}
          />

          <ClosingSection lang={lang} videoSrc={videoPlan.slots.closing} />
        </main>

        <Footer lang={lang} onChangeLang={setLang} />

        <MusicFloatingControl
          lang={lang}
          isPlaying={isPlaying}
          onTogglePlay={() => void togglePlay()}
          currentTime={currentTime}
        />

        <ChatbotWidget
          lang={lang}
          isOpen={chatbotOpen}
          onOpenChange={setChatbotOpen}
        />
      </div>
    </VideoCoordinatorProvider>
  );
}
