// The demo never contacts devices.
export function sendBuzzerSignal(deviceId) {
  window.dispatchEvent(new CustomEvent('demo-response', { detail: { deviceId } }))
}
