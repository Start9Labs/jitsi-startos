import { X509Certificate } from 'node:crypto'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { meetingIdTemplate } from '../utils'

const { InputSpec, Value } = sdk

// Keyed like store.json.
export const transcriptionInputSpec = InputSpec.of({
  TRANSCRIPTION_URL: Value.text({
    name: i18n('Transcription URL'),
    description: i18n(
      'The WebSocket address the video bridge streams each call\'s audio to, containing "{{MEETING_ID}}" where the service expects the ID of the meeting. Leave empty to turn transcription off.',
    ),
    placeholder: `wss://transcribe.example.com/record/${meetingIdTemplate}`,
    default: null,
    required: false,
    patterns: [
      {
        regex: '^wss?://\\S*\\{\\{MEETING_ID\\}\\}\\S*$',
        description: i18n(
          'A ws:// or wss:// address that contains "{{MEETING_ID}}".',
        ),
      },
    ],
  }),
  TRANSCRIPTION_AUTHORIZATION: Value.text({
    name: i18n('Authorization header'),
    description: i18n(
      'Sent with every connection to the transcription service, if it asks for one. Often "Bearer" followed by a token.',
    ),
    placeholder: 'Bearer …',
    default: null,
    required: false,
    masked: true,
    patterns: [
      {
        regex: '^[ -~]*$',
        description: i18n('Printable ASCII characters only.'),
      },
    ],
  }),
  TRANSCRIPTION_AUTO: Value.toggle({
    name: i18n('Transcribe every call automatically'),
    description: i18n(
      'Transcription starts with each call, and everyone in it sees that it is on. When off, a moderator starts it from the meeting.',
    ),
    default: true,
  }),
  TRANSCRIPTION_PARTICIPANTS_URL: Value.text({
    name: i18n('Participants URL'),
    description: i18n(
      'Where to send the display names of participants, if the transcription service takes them. The audio itself carries only an ID for each speaker.',
    ),
    placeholder: 'https://transcribe.example.com/participants',
    default: null,
    required: false,
    patterns: [
      {
        regex: '^https?://\\S+$',
        description: i18n('An http:// or https:// address.'),
      },
    ],
  }),
  TRANSCRIPTION_CA: Value.textarea({
    name: i18n('Trusted certificate'),
    description: i18n(
      'The root certificate of the transcription service, in PEM format, if its address is neither on this server nor a public domain.',
    ),
    placeholder: '-----BEGIN CERTIFICATE-----',
    default: null,
    required: false,
  }),
})

export const transcription = sdk.Action.withInput(
  'transcription',

  {
    name: i18n('Transcription'),
    description: i18n(
      "Stream each call's audio, one track per speaker, to a transcription service that supports Jitsi's bridge-native transcription. Saving a change restarts Jitsi Meet if it is running, which ends any meeting in progress.",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  transcriptionInputSpec,

  async () => {
    const store = await storeJson.read().once()
    return {
      TRANSCRIPTION_URL: store?.TRANSCRIPTION_URL || null,
      TRANSCRIPTION_AUTHORIZATION: store?.TRANSCRIPTION_AUTHORIZATION || null,
      TRANSCRIPTION_AUTO: store?.TRANSCRIPTION_AUTO,
      TRANSCRIPTION_PARTICIPANTS_URL:
        store?.TRANSCRIPTION_PARTICIPANTS_URL || null,
      TRANSCRIPTION_CA: store?.TRANSCRIPTION_CA || null,
    }
  },

  async ({ effects, input }) => {
    const ca = input.TRANSCRIPTION_CA?.trim() ?? ''
    // The images refuse to start on a certificate they cannot read.
    if (ca) {
      const blocks = ca.match(
        /-----BEGIN CERTIFICATE-----[^-]+-----END CERTIFICATE-----/g,
      )
      try {
        if (!blocks) throw new Error('no certificate')
        blocks.forEach((pem) => new X509Certificate(pem))
      } catch {
        throw new Error(
          i18n('The trusted certificate is not a valid PEM certificate.'),
        )
      }
    }
    await storeJson.merge(effects, {
      TRANSCRIPTION_URL: input.TRANSCRIPTION_URL ?? '',
      TRANSCRIPTION_AUTHORIZATION: input.TRANSCRIPTION_AUTHORIZATION ?? '',
      TRANSCRIPTION_AUTO: input.TRANSCRIPTION_AUTO,
      TRANSCRIPTION_PARTICIPANTS_URL:
        input.TRANSCRIPTION_PARTICIPANTS_URL ?? '',
      TRANSCRIPTION_CA: ca,
    })
  },
)
