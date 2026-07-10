@AGENTS.md

# Timeleft — Event Discovery

Social-dining app. This feature: an **event discovery screen** — browse, search,
filter, sort upcoming events, see availability at a glance, tap into detail.
Data comes from a single static endpoint:
`GET https://cdn.timeleft.com/frontend-tech-test/events.json`

## Stack

- **Expo SDK 57** (`expo-router` for navigation) — file-based routes.
- **TanStack Query** — the data layer. All server state goes through it.
  No server data in `useState`/Redux/Context.
- **MMKV** (`react-native-mmkv`) — persistence (query cache, last-used
  filters/sort, recent searches). Requires **expo-dev-client** — see below.
- **expo-image** — all images (`Image` from `expo-image`, never RN `Image`).
- **@gorhom/bottom-sheet** (+ `react-native-gesture-handler`) — bottom sheets
  for city/sort/status pickers. `SheetModal` wraps it with a declarative
  `visible`/`onClose` API. Root is wrapped in `GestureHandlerRootView` +
  `BottomSheetModalProvider`.
- **StyleSheet + design tokens** — no styling libraries. Tokens live in
  `constants/theme.ts`; components consume tokens, never raw literals.

> ⚠️ **No Expo Go.** MMKV is native (JSI), so the app runs on a
> **dev build** (`expo-dev-client`), not Expo Go. `npx expo run:ios` /
> `run:android`, or a prebuilt dev client. The README documents this.

## Architecture — feature-first

Routes are **thin**; all logic lives in `src/`. Only the expo-router tree stays
at the repo root in `app/`.

```
app/                      # expo-router routes ONLY — thin, delegate to src/features
  (tabs)/index.tsx        #   → events list screen
  event/[id].tsx          #   → event detail screen
src/
  features/
    events/
      api/                # query fns (uses lib/api client) + typed responses
      components/         # EventCard, EventList, StatsBar, FilterSheet, …
      hooks/              # useEvents, useEventFilters, useEventStats, …
      utils/              # normalize/search/sort/status helpers
      types.ts            # Event, Zone, City, EventStatus, …
  constants/              # theme.ts (colors light/dark, spacing, radii, typography, fonts)
  lib/                    # cross-cutting infra (barrel per subfolder)
    api/                  #   client.ts (fetch + ApiError, base URL from env), index.ts
    query/                #   queryClient.ts, queryKeys.ts (SoT), persister.ts (MMKV), index.ts
  components/             # shared, feature-agnostic UI primitives
```

Rules:
- A feature owns its components/hooks/types/utils. Cross-feature reuse is
  promoted to `src/components/` or `src/lib/`, never imported feature→feature.
- Import via the `@/*` alias → `./src/*` (configured in tsconfig), not deep
  relative paths. Router files in `app/` import features via `@/…`.
- **Query state** flows through `PersistQueryClientProvider` (root layout),
  persisted to MMKV via `lib/query/persister`. **Client UI state** (filters,
  sort, search) lives in Zustand.
- API base URL comes from `EXPO_PUBLIC_API_BASE_URL` (`.env`, committed for
  review only); `lib/api/client` has a `??` fallback so clone-and-run works.

## Conventions

- **TypeScript strict.** No `any`. Model the API precisely in
  `features/events/types.ts`; treat `status` as an **open enum** (API may add
  values) and handle unknowns defensively.
- **Styling:** `StyleSheet.create` at file bottom; every color/spacing/radius/
  font value comes from `theme/tokens`. No magic numbers inline.
- **Data fetching:** query fns in `api/`; centralized `queryKeys` factory;
  loading/error/empty/refetch handled via Query state, not ad-hoc flags.
- **Lists:** FlashList only. `React.memo` the row component and the
  `renderItem`; **no inline functions/objects** in row props (breaks
  memoization); stable `keyExtractor`. Pull-to-refresh (`onRefresh`/
  `refreshing`) + a `ListFooterComponent` loader for the bottom.
- **Search:** normalized (strip diacritics + case-fold) token match across
  type/zone/city/country. Debounced with timer cleanup (cancellation); the
  events query forwards its `AbortSignal` to `fetch`.
- **Status enum:** `upcoming | live | past` (open type — handle unknowns).
- **Naming:** components `PascalCase.tsx`, hooks `useThing.ts`, utils camelCase.

## Testing

- **Jest + @testing-library/react-native**, plus `jest-expo`.
- Prioritize pure logic (search normalization, filtering, sorting, status/stats
  derivation) and key component behavior (EventCard, filter interactions).
- Explain coverage choices and future work in the README.

## Non-negotiable

- Expo changed in SDK 57. **Read the exact v57 docs before writing app code:**
  https://docs.expo.dev/versions/v57.0.0/
