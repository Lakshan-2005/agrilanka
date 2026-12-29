import assert from 'node:assert/strict'
import test from 'node:test'
import { loadDataset, invalidateDatasets } from '../src/services/datasetCache.ts'

test('successful data is cached without editing the records', async () => {
  const records = [{ id: 1, name: 'Test record' }]
  let calls = 0
  const loader = async () => { calls++; return records }
  assert.deepEqual(await loadDataset('test:success', loader), records)
  assert.deepEqual(await loadDataset('test:success', loader), records)
  assert.equal(calls, 1)
})

test('explicit refresh invalidates the requested dataset only', async () => {
  let calls = 0
  const loader = async () => ++calls
  await loadDataset('test:refresh:a', loader)
  await loadDataset('test:other:a', loader)
  invalidateDatasets('test:refresh:')
  assert.equal(await loadDataset('test:other:a', loader), 2)
  assert.equal(await loadDataset('test:refresh:a', loader), 3)
})

test('failed or aborted requests are not cached', async () => {
  await assert.rejects(loadDataset('test:error', async () => { throw new Error('API unavailable') }))
  assert.equal(await loadDataset('test:error', async () => 42), 42)
  const controller = new AbortController()
  await assert.rejects(loadDataset('test:abort', async () => {
    controller.abort()
    return 12
  }, controller.signal), { name: 'AbortError' })
  assert.equal(await loadDataset('test:abort', async () => 13), 13)
})

test('concurrent requests without abort signals are deduplicated', async () => {
  let calls = 0
  const loader = async () => { calls++; return ['test'] }
  await Promise.all([loadDataset('test:concurrent', loader), loadDataset('test:concurrent', loader)])
  assert.equal(calls, 1)
})

test('in-flight requests invalidated by Refresh cannot overwrite newer cache entries', async () => {
  let finish
  const old = loadDataset('test:race', () => new Promise(resolve => { finish = resolve }))
  invalidateDatasets('test:race')
  await loadDataset('test:race', async () => 'fresh')
  finish('stale')
  assert.equal(await old, 'stale')
  assert.equal(await loadDataset('test:race', async () => 'unexpected'), 'fresh')
})

test('expired results are fetched again', async () => {
  const original = Date.now
  let now = original()
  Date.now = () => now
  try {
    await loadDataset('test:expiry', async () => 1)
    now += 120001
    assert.equal(await loadDataset('test:expiry', async () => 2), 2)
  } finally {
    Date.now = original
  }
})
