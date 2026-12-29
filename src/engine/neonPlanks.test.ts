import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NEON_BRAND_DOMAIN,
  NEON_CTA_HEADLINE,
  buildNeonPlanksSpec,
  computeNeonPlanksLayout,
  normalizeNeonChannelName,
} from './neonPlanks.ts';

test('normalizeNeonChannelName trims, uppercases, falls back cleanly, and caps length', () => {
  assert.equal(normalizeNeonChannelName(undefined), 'FLOW KIDS TV');
  assert.equal(normalizeNeonChannelName('   '), 'FLOW KIDS TV');
  assert.equal(normalizeNeonChannelName('  Aksi Mobil Channel  '), 'AKSI MOBIL CHANNEL');
  assert.equal(
    normalizeNeonChannelName('Super Ultra Mega Awesome Gaming Channel Name 12345').length,
    32,
  );
});

test('computeNeonPlanksLayout places both planks on opposite sides ahead of center within any map', () => {
  for (const size of [60, 120, 220]) {
    const { leftPlank, rightPlank } = computeNeonPlanksLayout(size);
    assert.ok(leftPlank.x < 0, `Left plank should be on -X for size ${size}`);
    assert.ok(rightPlank.x > 0, `Right plank should be on +X for size ${size}`);
    assert.equal(leftPlank.x, -rightPlank.x);
    assert.ok(leftPlank.z < 0 && rightPlank.z < 0, 'Both planks should sit ahead of arena center');
    assert.ok(Math.abs(leftPlank.x) < size / 2 && Math.abs(leftPlank.z) < size / 2);
    assert.ok(leftPlank.rotY > 0 && rightPlank.rotY < 0, 'Both planks should angle inward toward viewer');
  }
});

test('buildNeonPlanksSpec exposes mandatory floworkos.com and subscribe CTA copy', () => {
  const spec = buildNeonPlanksSpec(120, 'Bintang Turbo');
  assert.equal(spec.domainText, NEON_BRAND_DOMAIN);
  assert.equal(spec.domainText, 'floworkos.com');
  assert.equal(spec.ctaHeadline, NEON_CTA_HEADLINE);
  assert.equal(spec.channelText, 'BINTANG TURBO');
});
