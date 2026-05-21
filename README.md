# Maestro Wikipedia Android - Demo Framework

Framework de testing E2E con Maestro para la app Wikipedia Android.

## Stack
- Tool: Maestro CLI 2.5.1
- App: Wikipedia Android (org.wikipedia)
- Platform: Android (ADB)

## Estructura
- flows/onboarding/ → flows de primer uso
- flows/search/     → flows de búsqueda
- flows/saved/      → flows de artículos guardados
- utils/            → flows reutilizables

## Cómo correr un flow
maestro test flows/onboarding/01_skip_onboarding.yaml

## Cómo correr toda la suite
maestro test flows/
