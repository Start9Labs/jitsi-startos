export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Jitsi Meet!': 0,
  'XMPP Server': 1,
  'The XMPP server is ready': 2,
  'The XMPP server is not ready': 3,
  'Web Interface': 4,
  'The web interface is ready': 5,
  'The web interface is not ready': 6,
  'Conference Focus': 7,
  'The conference focus is ready': 8,
  'The conference focus is not ready': 9,
  'Video Bridge': 10,
  'The video bridge is ready': 11,
  'The video bridge is not ready': 12,

  'Video Bridge Address': 41,
  'The video bridge advertises its published public IPv4.': 42,
  'Required for clearnet. Enable a public IPv4 address in the "Video Bridge Media" interface.': 38,
  'No public IPv4 published. The video bridge is reachable only on your local network.': 43,

  'TURN Relay': 45,
  'The TURN relay is ready': 47,
  'The TURN relay is not ready': 48,
  'TURN Relay Address': 49,
  'TURN and TURN over TLS are published on a public domain.': 50,
  'Required for clearnet. Add a public domain to the "TURN Relay" interface and enable both of its addresses.': 51,
  'The TURN relay has no public domain.': 52,

  // interfaces.ts
  'Web UI': 16,
  'The web interface of Jitsi Meet': 17,
  'Video Bridge Media': 18,
  'WebRTC media transport for video and audio': 19,
  'Relays media for participants who cannot reach the video bridge directly': 46,

  // init
  'Create an admin password so only you can start meetings.': 27,

  // actions (auth)
  'Reset Admin Password': 28,
  'Create Admin Password': 29,
  'Reset the administrator password for creating meetings': 30,
  'Create the administrator password for creating meetings': 31,
  Success: 32,
  'Your admin password has been set. Use these credentials to create meetings.': 33,
  Username: 34,
  Password: 35,
  'The current admin password stops working and is replaced by a newly generated one.': 44,

  // actions (prosody modules)
  'Prosody Modules': 53,
  'Choose additional Prosody modules to load. Saving restarts Jitsi Meet if it is running, which ends any meeting in progress.': 54,
  'Virtual Host Modules': 55,
  'Loaded on the main and guest virtual hosts.': 56,
  'Conference Room Modules': 57,
  'Loaded on the conference room component.': 58,
  'Speaker Stats Modules': 59,
  'Loaded on the speaker stats component.': 60,
  'Lowercase letters, digits and underscores only, without the "mod_" prefix or the ".lua" ending.': 61,

  // recording (external Jibri)
  'Recorder XMPP Address': 62,
  'The recorder XMPP port is published beyond your private network, at ${addresses}. Disable those addresses on the "Recorder XMPP" interface.': 63,
  'The recorder XMPP port is published on private addresses only.': 64,
  'Recorder XMPP': 65,
  'XMPP for an external Jibri recorder. Keep it on your private network.': 66,
  Recording: 67,
  'Recorder Connection Details': 71,
  'No private address is enabled on the "Recorder XMPP" interface. Enable one, then run this action again.': 76,
  'Cannot read the Recorder XMPP addresses, so the port may be published beyond your private network. Restart Jitsi Meet.': 80,
  'Waiting for a private address on the "Recorder XMPP" interface.': 81,
  'Rotate Recorder Passwords': 82,
  "Replace both passwords of the external Jibri recorder's accounts with newly generated ones.": 83,
  'XMPP certificate': 87,
  'Record meetings, or stream them live, through a Jibri recorder. Saving a change restarts Jitsi Meet if it is running, which ends any meeting in progress.': 91,
  'Let a Jibri recorder record meetings. Install the Jibri service on this server, or run Jibri on another server and allow it below.': 92,
  'Allow recorders on other servers': 93,
  'Adds a Recorder XMPP interface on your private network for a Jibri on another server. Recorder Connection Details then shows what it needs.': 94,
  'Live streaming': 95,
  'Lets a moderator stream a meeting through Jibri to an RTMP address, such as Owncast or YouTube.': 96,
  'Show what a Jibri recorder on another server needs to record meetings here.': 97,
  'Turn on Recording and "Allow recorders on other servers" in the Recording action first.': 98,
  'The Web UI has no HTTPS address a recorder could open meetings at.': 99,
  'The recorder certificate is not ready. Start Jitsi Meet with Recording on, then run this action again.': 100,
  'Keep these secret: they let a recorder join any meeting here, and its control account administers this Jitsi.': 101,
  'Connection string': 102,
  'For the Jibri service on another StartOS server: paste it into its Connect to Jitsi action.': 103,
  'Jibri environment': 104,
  "For a Jibri that doesn't run StartOS: its .env file. Keep XMPP_TRUST_ALL_CERTS=false and give it the certificate below.": 105,
  "For a Jibri that doesn't run StartOS: mount it into /usr/local/share/ca-certificates/ in its container.": 106,
  'Saving the new passwords restarts Jitsi Meet if it is running, which ends any meeting in progress. A Jibri on this server picks them up by itself; a recorder on another server stops connecting until you give it the new connection details.': 107,
  'New recorder passwords are set. Give any recorder on another server the new connection details.': 108,

  // actions (transcription)
  Transcription: 109,
  "Stream each call's audio, one track per speaker, to a transcription service that supports Jitsi's bridge-native transcription. Saving a change restarts Jitsi Meet if it is running, which ends any meeting in progress.": 110,
  'Transcription URL': 111,
  'The WebSocket address the video bridge streams each call\'s audio to, containing "{{MEETING_ID}}" where the service expects the ID of the meeting. Leave empty to turn transcription off.': 112,
  'A ws:// or wss:// address that contains "{{MEETING_ID}}".': 113,
  'Authorization header': 114,
  'Sent with every connection to the transcription service, if it asks for one. Often "Bearer" followed by a token.': 115,
  'Printable ASCII characters only.': 116,
  'Transcribe every call automatically': 117,
  'Transcription starts with each call, and everyone in it sees that it is on. When off, a moderator starts it from the meeting.': 118,
  'Participants URL': 119,
  'Where to send the display names of participants, if the transcription service takes them. The audio itself carries only an ID for each speaker.': 120,
  'An http:// or https:// address.': 121,
  'Trusted certificate': 122,
  'The root certificate of the transcription service, in PEM format, if its address is neither on this server nor a public domain.': 123,
  'The trusted certificate is not a valid PEM certificate.': 124,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
