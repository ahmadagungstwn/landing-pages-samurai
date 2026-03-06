import UnicornScene from "unicornstudio-react";

export default function BackgroundLayer() {
  return (
    <div className="fixed inset-0 z-0 w-screen h-screen">
      {/* Unicorn Studio WebGL Background */}
      <div className="absolute inset-0 w-full h-full">
        <UnicornScene
          projectId="QqdIhLR72NCOEXwXVPcN"
          width="100vw"
          height="100vh"
          scale={1}
          dpi={1.5}
          sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.1/dist/unicornStudio.umd.js"
        />
      </div>

      {/* Gradient overlays for readability
      <div className="absolute inset-0 bg-linear-to-t from-(--color-background-dark) via-transparent to-(--color-background-dark)/80 pointer-events-none" />
      <div className="absolute inset-0 bg-linear-to-r from-(--color-background-dark)/90 via-transparent to-(--color-background-dark)/90 pointer-events-none" /> */}
    </div>
  );
}
