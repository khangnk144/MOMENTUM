import { useBackgroundStore } from '../../stores/backgroundStore';

export function BackgroundLayer() {
  const currentUrl = useBackgroundStore((state) => state.currentUrl);
  const blurEnabled = useBackgroundStore((state) => state.blurEnabled);
  const overlayOpacity = useBackgroundStore((state) => state.overlayOpacity);

  return (
    <div className="fixed inset-0 z-0">
      {/* Layer 0: Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${currentUrl})` }}
      />
      
      {/* Layer 1: Gradient Overlay + Layer 2: Backdrop Blur */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-indigo-900/50 transition-all duration-700 ${
          blurEnabled ? 'backdrop-blur-sm' : ''
        }`}
        style={{ opacity: overlayOpacity }}
      />
    </div>
  );
}
