import { useBackgroundStore } from '../../stores/backgroundStore';

export function BackgroundLayer() {
  const currentUrl = useBackgroundStore((state) => state.currentUrl);
  const blurEnabled = useBackgroundStore((state) => state.blurEnabled);
  const overlayOpacity = useBackgroundStore((state) => state.overlayOpacity);

  return (
    <div className="fixed inset-0 z-0">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${currentUrl})` }}
      />

      {/* Cinematic vignette overlay */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          opacity: overlayOpacity,
          background: `
            radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.38) 100%),
            linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, transparent 35%, transparent 55%, rgba(0,0,0,0.5) 100%)
          `,
          backdropFilter: blurEnabled ? 'blur(1.5px)' : 'none',
          WebkitBackdropFilter: blurEnabled ? 'blur(1.5px)' : 'none',
        }}
      />
    </div>
  );
}
