import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.0.11509.2:0',
  releaseNotes: {
    en_US:
      'Updated Jitsi Meet to stable-11509-2, a maintenance release that applies participant validation in breakout rooms too. Full notes: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11509-2',
    es_ES:
      'Jitsi Meet actualizado a stable-11509-2, una versión de mantenimiento que aplica la validación de participantes también en las salas de grupos. Notas completas: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11509-2',
    de_DE:
      'Jitsi Meet auf stable-11509-2 aktualisiert, eine Wartungsversion, die die Teilnehmerprüfung auch in Breakout-Räumen anwendet. Vollständige Hinweise: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11509-2',
    pl_PL:
      'Zaktualizowano Jitsi Meet do stable-11509-2, wydania serwisowego, które stosuje weryfikację uczestników także w pokojach podgrup. Pełne informacje: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11509-2',
    fr_FR:
      'Jitsi Meet mis à jour vers stable-11509-2, une version de maintenance qui applique aussi la validation des participants dans les salles de sous-groupes. Notes complètes : https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11509-2',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
