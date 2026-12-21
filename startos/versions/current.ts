import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.0.11653:0',
  releaseNotes: {
    en_US:
      'Updated Jitsi Meet to stable-11653. Before joining, the camera preview offers an audio test; switching speakers or headphones during a meeting is more reliable; and the meeting explains why it needs the microphone and camera, and how to unblock them after access was denied. Full notes: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11653',
    es_ES:
      'Jitsi Meet actualizado a stable-11653. Antes de unirte, la vista previa de la cámara ofrece una prueba de audio; cambiar de altavoces o auriculares durante una reunión es más fiable; y la reunión explica por qué necesita el micrófono y la cámara, y cómo desbloquearlos si se denegó el acceso. Notas completas: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11653',
    de_DE:
      'Jitsi Meet auf stable-11653 aktualisiert. Vor dem Beitritt bietet die Kameravorschau einen Audiotest; der Wechsel von Lautsprechern oder Kopfhörern während einer Besprechung ist zuverlässiger; und die Besprechung erklärt, warum sie Mikrofon und Kamera braucht und wie man sie nach verweigertem Zugriff freigibt. Vollständige Hinweise: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11653',
    pl_PL:
      'Zaktualizowano Jitsi Meet do stable-11653. Przed dołączeniem podgląd kamery oferuje test dźwięku; przełączanie głośników lub słuchawek w trakcie spotkania działa pewniej; a spotkanie wyjaśnia, dlaczego potrzebuje mikrofonu i kamery oraz jak je odblokować po odmowie dostępu. Pełne informacje: https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11653',
    fr_FR:
      'Jitsi Meet mis à jour vers stable-11653. Avant de rejoindre, l’aperçu de la caméra propose un test audio ; changer de haut-parleurs ou de casque pendant une réunion est plus fiable ; et la réunion explique pourquoi elle a besoin du micro et de la caméra, et comment les débloquer après un refus d’accès. Notes complètes : https://github.com/jitsi/docker-jitsi-meet/releases/tag/stable-11653',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
