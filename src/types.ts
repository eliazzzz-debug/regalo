export type ZoneId = "house" | "garden" | "clouds" | "stars" | "cafe" | "secret";

export type CharacterKind =
  | "chiikawa"
  | "hachiware"
  | "usagi"
  | "momonga"
  | "kurimanju";

export type Mood = "happy" | "surprised" | "sleepy" | "love" | "cheer" | "sad";

export type StickerKind =
  | "strawberry"
  | "teacup"
  | "moon"
  | "rainbow"
  | "cake"
  | "sun"
  | "heart"
  | "ribbon"
  | "pudding"
  | "flower";

export type FxKind = "heart" | "star" | "sparkle" | "petal" | "note" | "confetti";

export interface Point {
  x: number;
  y: number;
}
