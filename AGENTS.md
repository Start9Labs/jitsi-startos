# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't re-enable the XMPP websocket (`ENABLE_XMPP_WEBSOCKET`) or STUN (`JVB_DISABLE_STUN`), and don't turn off private candidates (`JVB_ADVERTISE_PRIVATE_CANDIDATES`).** Each breaks calls in a way README's environment table describes; the last silences every meeting held without a public IPv4.
- **Read exposure that feeds only a health check with `.onChange`, not `.const()`.** A `.const()` read restarts every daemon each time an address is toggled.
- **Keep `prosodyModulePattern` on both the action's input and `store.json`'s shape.** Upstream's templates paste each module name between quotes in prosody's Lua configuration, so a looser pattern on either lets a name close the string.
- **Keep the recorder's XMPP port on its own `xmpp-multi` host, and change the Jibri passwords only through an action that re-registers them (Recording on) or deletes their account files first (Recording off).** A domain belongs to its host, so a binding on `ui-multi` would sit one switch away from the Web UI's public domain; and prosody's `register-setup` keeps the password an account was created with, so a new one written only to `store.json` locks Jibri out.
- **Keep Jibri's accounts deleted while Recording is off.** The `jibri` account is a prosody admin that can sign in over public BOSH and join the bridge brewery as a fake video bridge; `prosodyctl` here deletes users only through a running prosody, hence the file-level purge in `recorderSetupExec`. Everything that writes inside `/config/certs` runs as `s6`, who can plant links there, so the certificate is read without following links.
- **`recorderPublicSubpath`, `recorderCredentialsFile`, `RecorderConnection` and `encodeRecorderConnection`/`decodeRecorderConnection` in `startos/utils.ts` are imported by `jibri-startos`.** Changing one breaks every connected Jibri until both packages ship together.
- **Keep the request body `assets/mod_bridge_transcription.lua` sends to the Participants URL compatible.** Transcription services outside this repository parse it; README's Transcription section is its contract.
