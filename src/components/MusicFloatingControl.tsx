import { useState } from 'react';
import lyricsData from '../data/lyrics.json';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';

interface LyricLine {
  time: number;
  text: string;
}

interface MusicFloatingControlProps {
  lang: Language;
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentTime: number;
}

export function MusicFloatingControl({
  lang,
  isPlaying,
  onTogglePlay,
  currentTime
}: MusicFloatingControlProps) {
  const [lyricsOpen, setLyricsOpen] = useState(false);
  const t = TRANSLATIONS[lang];
  const lines = (lyricsData as LyricLine[]) || [];

  const activeLineIndex = lines.reduce((acc, line, idx) => {
    return currentTime >= line.time ? idx : acc;
  }, -1);

  return (
    <div className="fixed bottom-4 start-4 z-40 flex flex-col items-start gap-2">
      {lyricsOpen && (
        <div
          role="dialog"
          aria-label={t.music.lyricsTitle}
          className="animate-panel-in w-[280px] sm:w-[320px] rounded-2xl border border-[#FEFEFE]/20 bg-[#260913]/95 backdrop-blur-md p-4 text-[#FEFEFE] shadow-2xl"
        >
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#FEFEFE]/10">
            <h3 className="font-display text-sm font-semibold">{t.music.lyricsTitle}</h3>
            <button
              type="button"
              onClick={() => setLyricsOpen(false)}
              aria-label={t.music.closeLyrics}
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-[#FEFEFE]/10 text-[#FEFEFE]/80"
            >
              ×
            </button>
          </div>
          {lines.length === 0 ? (
            <p className="text-xs text-[#FEFEFE]/75 leading-relaxed">
              {t.music.lyricsEmpty}
            </p>
          ) : (
            <div className="max-h-40 overflow-y-auto space-y-2 text-xs">
              {lines.map((line, idx) => (
                <p
                  key={`${line.time}-${idx}`}
                  className={`transition-opacity ${
                    idx === activeLineIndex
                      ? 'text-[#FEFEFE] font-semibold opacity-100'
                      : 'text-[#FEFEFE]/55'
                  }`}
                >
                  {line.text}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? t.music.pause : t.music.play}
          aria-pressed={isPlaying}
          data-testid="floating-music-button"
          className="inline-flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-full border border-[#FEFEFE]/25 bg-[#2C0B17]/90 backdrop-blur-md text-[#FEFEFE] text-xs font-semibold shadow-xl hover:bg-[#421525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
        >
          {isPlaying ? (
            <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
              <span className="w-[2.5px] h-full bg-[#FEFEFE] rounded-full eq-bar" />
              <span
                className="w-[2.5px] h-full bg-[#FEFEFE] rounded-full eq-bar"
                style={{ animationDelay: '0.18s' }}
              />
              <span
                className="w-[2.5px] h-full bg-[#FEFEFE] rounded-full eq-bar"
                style={{ animationDelay: '0.36s' }}
              />
            </span>
          ) : (
            <svg className="w-4 h-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5z" strokeLinejoin="round" />
              <path d="m22 9-6 6M16 9l6 6" strokeLinecap="round" />
            </svg>
          )}
          <span>{isPlaying ? t.music.playing : t.music.muted}</span>
        </button>

        <button
          type="button"
          onClick={() => setLyricsOpen((prev) => !prev)}
          aria-expanded={lyricsOpen}
          aria-label={lyricsOpen ? t.music.closeLyrics : t.music.openLyrics}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FEFEFE]/25 bg-[#2C0B17]/90 backdrop-blur-md text-[#FEFEFE] shadow-xl hover:bg-[#421525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
