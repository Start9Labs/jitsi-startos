import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.0.11653:1',
  releaseNotes: {
    en_US:
      "Adds a Transcription action. It streams each call's audio, one track per speaker, to a transcription service that supports Jitsi's bridge-native transcription, either for every call or when a moderator starts it.",
    es_ES:
      'Añade la acción Transcripción. Envía el audio de cada llamada, una pista por orador, a un servicio de transcripción compatible con la transcripción nativa del puente de Jitsi, en todas las llamadas o cuando un moderador la inicia.',
    de_DE:
      'Fügt die Aktion Transkription hinzu. Sie überträgt den Ton jedes Anrufs, eine Spur pro Sprecher, an einen Transkriptionsdienst, der die bridge-native Transkription von Jitsi unterstützt, entweder bei jedem Anruf oder wenn ein Moderator sie startet.',
    pl_PL:
      'Dodaje akcję Transkrypcja. Przesyła ona dźwięk każdej rozmowy, po jednej ścieżce na mówcę, do usługi transkrypcji obsługującej natywną transkrypcję mostka Jitsi, przy każdej rozmowie lub gdy uruchomi ją moderator.',
    fr_FR:
      'Ajoute l’action Transcription. Elle envoie l’audio de chaque appel, une piste par intervenant, à un service de transcription compatible avec la transcription native du pont de Jitsi, pour chaque appel ou lorsqu’un modérateur la démarre.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
