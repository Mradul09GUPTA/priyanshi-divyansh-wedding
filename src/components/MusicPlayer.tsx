
import { Pause, Play } from 'lucide-react'

interface Props {
  playing: boolean
  toggle: () => void | Promise<void>
  unavailable: boolean
}

export default function MusicPlayer({
  playing,
  toggle,
  unavailable,
}: Props) {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-6">
      {unavailable && (
        <span
          role="status"
          className="rounded-full bg-ivory px-3 py-1 font-sans text-xs text-brown shadow"
        >
          Music unavailable on this device
        </span>
      )}

      <button
        type="button"
        onClick={() => void toggle()}
        aria-pressed={playing}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        className="relative flex h-12 items-center gap-2 rounded-full border border-gold bg-maroon px-4 font-sans text-sm text-ivory shadow-royal transition-colors hover:bg-maroon-deep"
      >
        {!playing && (
          <span
            className="music-ring absolute inset-0 rounded-full border border-gold"
            aria-hidden="true"
          />
        )}

        {playing ? (
          <Pause className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Play className="h-5 w-5" aria-hidden="true" />
        )}

        <span className="hidden sm:inline">
          {playing ? 'Pause music' : 'Play music'}
        </span>
      </button>
    </div>
  )
}
