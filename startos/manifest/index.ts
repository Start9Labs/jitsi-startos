import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

const jitsiImageTag = 'stable-11509-2'

export const manifest = setupManifest({
  id: 'jitsi',
  title: 'Jitsi Meet',
  license: 'Apache-2.0',
  packageRepo: 'https://github.com/Start9Labs/jitsi-startos',
  upstreamRepo: 'https://github.com/jitsi/docker-jitsi-meet',
  marketingUrl: 'https://jitsi.org/',
  donationUrl: null,
  description: { short, long },
  volumes: ['main', 'public'],
  images: {
    web: {
      source: { dockerTag: `ghcr.io/jitsi/web:${jitsiImageTag}` },
      arch: ['x86_64', 'aarch64'],
    },
    prosody: {
      source: { dockerTag: `ghcr.io/jitsi/prosody:${jitsiImageTag}` },
      arch: ['x86_64', 'aarch64'],
    },
    jicofo: {
      source: { dockerTag: `ghcr.io/jitsi/jicofo:${jitsiImageTag}` },
      arch: ['x86_64', 'aarch64'],
    },
    jvb: {
      source: { dockerTag: `ghcr.io/jitsi/jvb:${jitsiImageTag}` },
      arch: ['x86_64', 'aarch64'],
    },
    coturn: {
      source: { dockerTag: 'coturn/coturn:4.19.2' },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
