interface PhilosophyBannerProps {
  onExploreCurriculum?: () => void;
}

export function PhilosophyBanner({
  onExploreCurriculum,
}: PhilosophyBannerProps) {
  return (
    <div className="editorial-dark-banner relative p-6 sm:p-8 text-[#FFFDFC] overflow-hidden">
      {/* Three subtle twinkling 4-point stars (adapted from mariejadicentil.com dark mission banner) */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="star-twinkle absolute top-5 right-7 opacity-80 pointer-events-none"
      >
        <path
          d="M8 0.5L9.6 6.4L15.5 8L9.6 9.6L8 15.5L6.4 9.6L0.5 8L6.4 6.4L8 0.5Z"
          fill="#FCEAEA"
        />
      </svg>
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="star-twinkle star-twinkle-delay-1 absolute bottom-6 right-20 opacity-65 pointer-events-none"
      >
        <path
          d="M8 0.5L9.6 6.4L15.5 8L9.6 9.6L8 15.5L6.4 9.6L0.5 8L6.4 6.4L8 0.5Z"
          fill="#E9F0E6"
        />
      </svg>
      <svg
        width="10"
        height="10"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="star-twinkle star-twinkle-delay-2 absolute top-10 right-24 opacity-55 pointer-events-none"
      >
        <path
          d="M8 0.5L9.6 6.4L15.5 8L9.6 9.6L8 15.5L6.4 9.6L0.5 8L6.4 6.4L8 0.5Z"
          fill="#F5C6CB"
        />
      </svg>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          <p className="font-serif italic text-2xl sm:text-[30px] font-semibold leading-snug text-[#FFFDFC]">
            &ldquo;Mengenal tubuh sendiri bukan untuk takut, tapi biar kita tenang mengambil keputusan yang tepat.&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-[#F4D9DC] leading-relaxed">
            Berangkat dari tiga laku Ladies &amp; Gentlewomen:{' '}
            <strong className="text-[#FFFDFC]">Mamayu Hayuning Pribadi</strong> (kenal diri),{' '}
            <strong className="text-[#FFFDFC]">Sasama</strong> (bertumbuh bersama), dan{' '}
            <strong className="text-[#FFFDFC]">Bhawana</strong> (bermanfaat bagi sesama).
          </p>
        </div>

        {onExploreCurriculum && (
          <button
            type="button"
            onClick={onExploreCurriculum}
            className="pressable btn-halo shrink-0 self-start lg:self-end min-h-[42px] px-4 py-2 rounded-[12px] bg-[#FFFDFC] hover:bg-accent-blush text-ink-primary text-xs sm:text-sm font-bold whitespace-nowrap"
          >
            Jelajahi Kurikulum 6 Minggu
          </button>
        )}
      </div>
    </div>
  );
}
