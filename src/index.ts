/**
 * @amlplugins/deepgram-listen-live
 *
 * Thin namespaced re-export of the native @deepgram/sdk SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Deepgram Live (STT) — streaming transcription over WebSocket with interim results and VAD events.
 */

import * as _sdk from "@deepgram/sdk";
export * from "@deepgram/sdk";
export { _sdk as sdk };
export default _sdk;
