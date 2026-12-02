import type { CreatePlayer } from "../lib/types";
import {
  PLAYER_DESCRIPTION_FIELDS,
  getRefusedPlayerName,
  type PlayerDescriptionField,
} from "../lib/playerIdentity";

const DESCRIPTION_OPTIONS: Record<Exclude<PlayerDescriptionField, "description">, string[]> = {
  race: [
    "Black or African descent",
    "White",
    "Asian",
    "Indigenous or Native American",
    "Middle Eastern or North African",
    "Native Hawaiian or Pacific Islander",
    "Multiracial",
    "Other",
    "Unknown",
  ],
  gender: ["Man", "Woman", "Other", "Unknown"],
  age: ["18–20", "21–29", "30–39", "40–49", "50–59", "60–69", "70–79", "80+", "Unknown"],
  build: ["Slim", "Average", "Athletic", "Stocky", "Heavyset", "Other", "Unknown"],
};

export function PlayerDescriptionFields({
  player,
  disabled,
  onChange,
}: {
  player: Partial<CreatePlayer>;
  disabled: boolean;
  onChange: (field: PlayerDescriptionField, value: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {PLAYER_DESCRIPTION_FIELDS.map((field) => (
        <label key={field} className={`space-y-1.5 ${field === "description" ? "sm:col-span-2" : ""}`}>
          <span className="block text-xs font-medium text-muted-foreground capitalize">
            {field}
          </span>
          {field === "description" ? (
            <textarea
              value={player[field] || ""}
              onChange={(event) => onChange(field, event.target.value)}
              disabled={disabled}
              placeholder="Additional identifying details"
              rows={3}
              className="w-full rounded-sm border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent/60 disabled:opacity-50"
            />
          ) : (
            <>
              <select
                value={field !== "age" && (player[field] === "Other" || player[field]?.startsWith("Other:")) ? "Other" : player[field] || ""}
                onChange={(event) => onChange(field, event.target.value === "Other" ? "Other: " : event.target.value)}
                disabled={disabled}
                className="h-9 w-full rounded-sm border border-border bg-secondary px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent/60 disabled:opacity-50"
              >
                <option value="">Select {field === "age" ? "approximate age" : field}</option>
                {player[field] && !DESCRIPTION_OPTIONS[field].includes(player[field]) && !player[field].startsWith("Other:") && (
                  <option value={player[field]}>{player[field]} (current)</option>
                )}
                {DESCRIPTION_OPTIONS[field].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {field !== "age" && (player[field] === "Other" || player[field]?.startsWith("Other:")) && (
                <input
                  aria-label={`Specify other ${field}`}
                  value={player[field]?.replace(/^Other:\s?/, "").replace(/^Other$/, "") || ""}
                  onChange={(event) => onChange(field, `Other: ${event.target.value}`)}
                  placeholder={`Please specify ${field}`}
                  disabled={disabled}
                  required
                  className="mt-2 h-9 w-full rounded-sm border border-border bg-secondary px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent/60 disabled:opacity-50"
                />
              )}
            </>
          )}
        </label>
      ))}
      <p className="text-xs text-muted-foreground sm:col-span-2">
        Player identification: {getRefusedPlayerName(player) || "Enter at least one descriptive detail."}
      </p>
    </div>
  );
}
