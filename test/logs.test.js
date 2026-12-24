import test from 'node:test'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { useLogsStore, DISPOSE_STATUS, csvText } from '../src/stores/useLogsStore.js'

test('change an alarm from pending to reviewed and reapply the filter', () => {
  setActivePinia(createPinia())
  const store = useLogsStore()
  store.setFilterParams({ filterStatus: DISPOSE_STATUS.PENDING })
  const alarm = store.filteredBeltLogs[0]
  const count = store.filteredBeltLogs.length
  assert.ok(store.updateLogStatus(alarm.id, DISPOSE_STATUS.REVIEWED, { remark: 'demo' }))
  assert.equal(store.filteredBeltLogs.length, count - 1)
  store.setFilterParams({ searchName: 'no-match' })
  assert.equal(store.filteredIntrusionLogs.length, 0)
  assert.equal(store.filteredBeltLogs.length, 0)
})
test('spreadsheet formulas are escaped in exported remarks', () => {
  assert.equal(csvText('  =1+1'), "'  =1+1")
  assert.equal(csvText('已复核'), '已复核')
})
