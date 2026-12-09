import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  jvbMediaHostId,
  jvbMediaInterfaceId,
  jvbMediaPort,
  turnHostId,
  turnInterfaceId,
  turnPort,
  turnsPort,
  uiHostId,
  uiInterfaceId,
  uiPort,
  xmppHostId,
  xmppInterfaceId,
  xmppPort,
} from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // Web UI
  const uiMulti = sdk.MultiHost.of(effects, uiHostId)
  const uiOrigin = await uiMulti.bindPort(uiPort, {
    protocol: 'http',
  })
  const uiReceipt = await uiOrigin.export([
    sdk.createInterface(effects, {
      name: i18n('Web UI'),
      id: uiInterfaceId,
      description: i18n('The web interface of Jitsi Meet'),
      type: 'ui',
      masked: false,
      schemeOverride: null,
      username: null,
      path: '',
      query: {},
    }),
  ])

  // JVB media
  const jvbMulti = sdk.MultiHost.of(effects, jvbMediaHostId)
  const jvbOrigin = await jvbMulti.bindPort(jvbMediaPort, {
    protocol: null,
    transport: 'udp',
    preferredExternalPort: jvbMediaPort,
    secure: { ssl: false },
    addSsl: null,
  })
  const jvbReceipt = await jvbOrigin.export([
    sdk.createInterface(effects, {
      name: i18n('Video Bridge Media'),
      id: jvbMediaInterfaceId,
      description: i18n('WebRTC media transport for video and audio'),
      type: 'api',
      masked: false,
      schemeOverride: null,
      username: null,
      path: '',
      query: {},
    }),
  ])

  const turnOrigin = await sdk.MultiHost.of(effects, turnHostId).bindPort(
    turnPort,
    {
      protocol: null,
      preferredExternalPort: turnPort,
      secure: { ssl: false },
      addSsl: {
        preferredExternalPort: turnsPort,
        alpn: null,
      },
    },
  )
  const turnReceipt = await turnOrigin.export([
    sdk.createInterface(effects, {
      name: i18n('TURN Relay'),
      id: turnInterfaceId,
      description: i18n(
        'Relays media for participants who cannot reach the video bridge directly',
      ),
      type: 'api',
      masked: false,
      schemeOverride: { ssl: 'turns', noSsl: 'turn' },
      username: null,
      path: '',
      query: {},
    }),
  ])

  const receipts = [uiReceipt, jvbReceipt, turnReceipt]

  // Bound while Recording is on, for a Jibri on this server at its bridge
  // address; exported, which puts it on the LAN, only while recorders on other
  // servers are allowed. Raw TCP: prosody requires STARTTLS on this port.
  const recording = await storeJson
    .read((s) => ({ on: s.ENABLE_RECORDING, remote: s.RECORDING_REMOTE }))
    .const(effects)
  if (recording?.on) {
    const xmppOrigin = await sdk.MultiHost.of(effects, xmppHostId).bindPort(
      xmppPort,
      {
        protocol: null,
        transport: 'tcp',
        preferredExternalPort: xmppPort,
        secure: { ssl: false },
        addSsl: null,
      },
    )
    if (recording.remote)
      receipts.push(
        await xmppOrigin.export([
          sdk.createInterface(effects, {
            name: i18n('Recorder XMPP'),
            id: xmppInterfaceId,
            description: i18n(
              'XMPP for an external Jibri recorder. Keep it on your private network.',
            ),
            type: 'api',
            masked: false,
            schemeOverride: null,
            username: null,
            path: '',
            query: {},
          }),
        ]),
      )
  }

  return receipts
})
