# GRAND THEFT AUTO: KARTUZY

Przeglądarkowy prototyp 3D osadzony w fikcjonalizowanej wersji Kartuz i okolic. To autorski projekt fanowski, nie jest to pełna produkcja Rockstar ani GTA VI.

## Uruchomienie lokalne
Wymagany Node.js 20 lub nowszy:

```bash
npm install
npm run dev
```

## Sterowanie
- WASD / strzałki: poruszanie się i prowadzenie auta
- E: wsiądź do auta / wysiądź
- F: interakcja fabularna, wejście/wyjście z domu
- T: pociąg pasażerski z Somonina do Kartuz (wejście tylko w Somoninie)
- Mysz: obracanie kamery
- Telefon: dotykowy panel kierunków i przyciski akcji

## Zawartość prototypu
- Intro fabularne i trzy misje samouczkowe.
- Nieodwracalny wybór kariery: policjant, farmer albo złodziej.
- Pierwsze zadania dla każdej kariery, powrót do domu i odblokowanie Key Clonera w fabule.
- Rynek, Pizzeria Italiane, dwie Biedronki, cmentarze, Goręczyno, Somonino i przystanek Bernardyno.
- Linia kolejowa Somonino–Kartuzy–Gdańsk z autonomicznymi pociągami; pasażer może wsiąść tylko w Somoninie i dojechać do Kartuz.
- Szkolna 6 z prostym wnętrzem, Mirką i Haroldem oraz kilkoma innymi domami.
- Samochód gracza, zaparkowane auta różnych marek, ruch uliczny i piesi.
- Znacznik celu misji oraz zapisywanie wybranej kariery i etapu fabuły w przeglądarce.

## Wydajność
Scena używa odległościowego cullingu: dalekie elementy otoczenia są wyłączane z renderowania poza aktywnym obszarem wokół gracza, a teren i główne drogi pozostają widoczne. Ruch uliczny i piesi są aktualizowani w prostej symulacji lokalnej.

**Ograniczenie techniczne:** geometria prototypu jest nadal tworzona przy uruchomieniu i pozostaje w pamięci. To nie jest jeszcze pełny streaming chunków, który wczytuje i zwalnia całe fragmenty świata wraz z zasobami. Culling ogranicza pracę renderera, ale sam w sobie nie zwalnia pamięci GPU/CPU. Modele, animacje, kolizje, audio, AI i kampanie wymagają dalszego rozwoju.

## Publikacja
Repozytorium zawiera workflow GitHub Pages. W ustawieniach repozytorium należy ustawić Pages → Build and deployment → Source: GitHub Actions. Po udanym wdrożeniu gra będzie dostępna pod adresem:
https://radekkarc1-crypto.github.io/edit-music-app/

## Status
Grywalny prototyp 3D do dalszych testów i rozbudowy. Nie jest to ukończona gra AAA.
