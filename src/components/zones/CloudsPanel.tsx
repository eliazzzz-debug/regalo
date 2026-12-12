import { HeartGame } from "../games/HeartGame";

export function CloudsPanel() {
  return (
    <div className="space-y-5">
      <p className="max-w-2xl text-base font-semibold leading-relaxed text-ink/80">
        Aquí arriba el viento es suave y los corazones se escapan flotando. Cada uno que atrapes se suma al contador de arriba. Y si
        miras con calma, hay estrellas durmiendo sobre las nubes.
      </p>
      <HeartGame />
    </div>
  );
}
