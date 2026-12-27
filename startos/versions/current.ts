import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.0:1',
  releaseNotes: {
    en_US:
      "God's Eye View moves to upstream's build of 26 December 2026 (still numbered 0.4.0). It brings many changes, including US temporary flight restrictions, street-level photo dots, more public camera sources and 3D vehicle models. Changelog: https://github.com/bilawalsidhu/gods-eye-view/blob/4c9cf33/CHANGELOG.md",
    es_ES:
      "God's Eye View pasa a la compilación original del 26 de diciembre de 2026 (todavía numerada 0.4.0). Trae muchos cambios, entre ellos las restricciones temporales de vuelo de EE. UU., puntos de fotos a pie de calle, más fuentes de cámaras públicas y modelos 3D de vehículos. Registro de cambios: https://github.com/bilawalsidhu/gods-eye-view/blob/4c9cf33/CHANGELOG.md",
    de_DE:
      "God's Eye View wechselt auf den Stand des Originalprojekts vom 26. Dezember 2026 (weiterhin als 0.4.0 nummeriert). Er bringt viele Änderungen, darunter zeitweilige Flugbeschränkungen der USA, Fotopunkte auf Straßenebene, weitere öffentliche Kameraquellen und 3D-Fahrzeugmodelle. Änderungsprotokoll: https://github.com/bilawalsidhu/gods-eye-view/blob/4c9cf33/CHANGELOG.md",
    pl_PL:
      "God's Eye View przechodzi na wersję projektu z 26 grudnia 2026 (nadal numerowaną 0.4.0). Wnosi wiele zmian, m.in. tymczasowe ograniczenia lotów w USA, punkty zdjęć z poziomu ulicy, więcej publicznych źródeł kamer i modele 3D pojazdów. Lista zmian: https://github.com/bilawalsidhu/gods-eye-view/blob/4c9cf33/CHANGELOG.md",
    fr_FR:
      "God's Eye View passe à la version du projet d'origine du 26 décembre 2026 (toujours numérotée 0.4.0). Elle apporte de nombreux changements, dont les restrictions de vol temporaires aux États-Unis, des points de photos au niveau de la rue, davantage de sources de caméras publiques et des modèles 3D de véhicules. Journal des modifications : https://github.com/bilawalsidhu/gods-eye-view/blob/4c9cf33/CHANGELOG.md",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
