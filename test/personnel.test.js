import test from 'node:test'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { usePersonnelStore } from '../src/stores/usePersonnelStore.js'

test('unbind, bind and look up by device', () => {
  setActivePinia(createPinia())
  const store = usePersonnelStore()
  const worker = store.personnel[0]
  const device = worker.deviceId
  store.unbindDevice(worker.id)
  assert.ok(store.unboundPersonnel.some((p) => p.id === worker.id))
  assert.ok(!store.getPersonnelByDeviceId(device))
  store.bindDevice(worker.id, device)
  assert.equal(store.getPersonnelByDeviceId(device).id, worker.id)
})
