# Lab 6 – paczka uzupełniająca

Kontynuujesz **własny projekt z Lab 5** (zbudowany od `lab-05-starter`). Ta paczka zawiera tylko pliki pomocnicze, których nie tworzysz w zadaniach. **Nie zawiera rozwiązań** – warstwę danych, komponenty i strony piszesz sam(a).

## Zawartość

| Plik | Do czego służy |
|---|---|
| `src/lib/demo-delay.ts` | funkcja `demoDelay()` – sztuczne opóźnienie odpowiedzi API, potrzebne w zadaniu 4 do obserwacji `Suspense` i streamingu |
| `sprawdz-projekt.mjs` | skrypt sprawdzający, czy Twój projekt z Lab 5 ma wszystko, czego wymaga Lab 6 |

## Instalacja

1. Skopiuj zawartość paczki do katalogu głównego swojego projektu (folder `src` wejdzie do istniejącego `src`; nic nie nadpisuje Twoich plików).
2. Uruchom sprawdzenie:
   ```bash
   node sprawdz-projekt.mjs 6
   ```
   Skrypt wypisze `OK` / `BRAK` dla każdego wymaganego elementu. Brakujące elementy dokończ według scenariusza Lab 5.
3. `npm install` (jeśli jeszcze nie robiłeś(aś)) i `npm run dev`.

## Jak użyć `demoDelay()` (zadanie 4)

W swoim `src/lib/api.ts`, na początku funkcji pobierającej dane (`fetchJson`), dodaj:

```ts
import { demoDelay } from "./demo-delay";

async function fetchJson<T>(path: string, revalidate: number | false = 3600): Promise<T> {
  await demoDelay();
  // … dalej Twój kod fetch …
}
```

Opóźnienie włączasz zmienną środowiskową (bez niej opóźnienia nie ma):

```bash
DEMO_DELAY_MS=1500 npm run dev
```

PowerShell: `$env:DEMO_DELAY_MS=1500; npm run dev`

## Czego ta paczka nie zawiera (robisz samodzielnie)

`src/lib/api.ts`, migracja `PostCard`/`PostGrid`, zmiana `[slug]` → `[id]`, `Comments`, `PostSearch`, `FavoriteButton`, `Suspense`, `generateStaticParams`, `generateMetadata`.
