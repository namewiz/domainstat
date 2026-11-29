import assert from 'node:assert/strict';
import test from 'node:test';
import { check } from '../dist/index.js';

test('accepts the top 20 African country codes and common registration suffixes', async () => {
  const countrySuffixes = 'co.za ng ma ke tn cv co.zw tz st ly cm so dz ci bw ao ml mu mz sn'.split(' ');
  const otherSuffixes = ['co.ke', 'co.tz', 'co.bw', 'co.mz', 'com.ng'];
  // With only validation enabled, accepted names return unknown without contacting a live service.
  const options = { only: ['validator'], cache: false };
  for (const suffix of [...countrySuffixes, ...otherSuffixes]) {
    const domain = `domainstat-test.${suffix}`;
    const result = await check(domain, options);
    assert.equal(result.availability, 'unknown', domain);
    assert.equal(result.error, undefined, domain);
  }
  for (const suffix of ['za', 'zw', 'invalid']) {
    assert.equal((await check(`domainstat-test.${suffix}`, options)).availability, 'unsupported');
  }
  assert.equal((await check('www.domainstat-test.co.ke', options)).availability, 'invalid');
});
