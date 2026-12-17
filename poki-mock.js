// The Defold extension calls this API via the same bridge as the Poki build.
window.PokiSDK = {
  async init() {},
  getLanguage() { return navigator.language; },
  gameLoadingProgress() {},
  gameLoadingFinished() {},
  gameplayStart() {},
  gameplayStop() {},
  async commercialBreak(onStart) {
    onStart?.();
  },
  async rewardedBreak({ onStart }) {
    onStart?.();
    return true;
  },
  captureError(message) { console.error(message); },
};
