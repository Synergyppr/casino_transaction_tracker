import type { CreatePlayer } from "./types";

export const PLAYER_DESCRIPTION_FIELDS = [
  "race",
  "gender",
  "age",
  "build",
  "description",
] as const;

export type PlayerDescriptionField = (typeof PLAYER_DESCRIPTION_FIELDS)[number];

export function getRefusedPlayerName(player: Partial<CreatePlayer>): string {
  return PLAYER_DESCRIPTION_FIELDS.map((field) => (player[field] || "").trim())
    .filter(Boolean)
    .join(", ");
}

export function hasMissingOtherDetails(player: Partial<CreatePlayer>): boolean {
  return (["race", "gender", "build"] as const).some((field) =>
    /^Other\s*:?\s*$/i.test(player[field] || "")
  );
}

export function formatPlayerDateStamp(value?: string): string {
  const timestamp = value?.trim();
  const legacy = timestamp?.match(
    /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2})?)$/
  );
  if (timestamp && !legacy) return timestamp;
  const date = legacy
    ? new Date(`${legacy[1]}T${legacy[2]}-04:00`)
    : new Date();
  if (Number.isNaN(date.getTime())) return timestamp || "";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Puerto_Rico",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

export function getPlayerIdentity(player: CreatePlayer) {
  const refused = player.refused ?? false;
  return {
    firstName: refused ? getRefusedPlayerName(player) : player.firstName.trim(),
    lastName: refused
      ? formatPlayerDateStamp(player.lastName)
      : player.lastName.trim(),
    phone: refused ? "" : (player.phone || "").trim(),
    race: (player.race || "").trim(),
    gender: (player.gender || "").trim(),
    age: (player.age || "").trim(),
    build: (player.build || "").trim(),
    description: (player.description || "").trim(),
    refused,
  };
}
