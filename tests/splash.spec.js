import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const app = new URL('../docs/index.html', import.meta.url);
const corners = fileURLToPath(new URL('./fixtures/corners.png', import.meta.url));

test.beforeEach(async ({ page }) => {
  await page.goto(app.href);
});

async function loadCorners(page) {
  await page.locator('#file').setInputFiles(corners);
  await expect(page.locator('#filename')).toHaveText('corners.png');
}

async function download(page, button, filename) {
  const pending = page.waitForEvent('download');
  await button.click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe(filename);
  return readFile(await file.path());
}

function saveBin(page) {
  return download(page, page.locator('#save'), 'CardputerZero_logo.bin');
}

test('サンプルを編集し、言語を切り替えても同じ BIN を保存できる', async ({ page }) => {
  await expect(page.getByText('サンプル')).toBeVisible();
  const original = await saveBin(page);
  await page.getByRole('button', { name: '拡大', exact: true }).click();
  await page.locator('#screen').press('ArrowRight');
  const edited = await saveBin(page);
  expect(edited.equals(original)).toBe(false);

  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.locator('#amount')).toHaveText('110%');
  expect((await saveBin(page)).equals(edited)).toBe(true);
  await page.getByRole('button', { name: 'Reset' }).click();
  expect((await saveBin(page)).equals(original)).toBe(true);
});

test('Splash ASM v1 の初期化、RGB565 の転送順、行間と末尾の命令を保持する', async ({ page }) => {
  await loadCorners(page);
  const bin = await saveBin(page);
  expect(bin).toHaveLength(110669);

  // FORMAT.md の検証済み BIN から、先頭画素より前の 263 バイトだけを照合する。
  expect(createHash('sha256').update(bin.subarray(0, 0x107)).digest('hex'))
    .toBe('92892fc2eded4567a824bf0b45855714d20c4d6182020bce4a32c0da0edb3963');
  expect(bin.readUInt16BE(0x00107)).toBe(0xf800); // 右上の赤
  expect(bin.readUInt16BE(0x00259)).toBe(0x07e0); // 右下の緑
  expect(bin.readUInt16BE(0x00260)).toBe(0x11aa); // 右上の左隣 #123456
  expect(bin.readUInt16BE(0x1aeee)).toBe(0xffff); // 左上の白
  expect(bin.readUInt16BE(0x1b040)).toBe(0x001f); // 左下の青
  for (let row = 1; row < 320; row++) {
    const start = 263 + 345 * row;
    expect(bin.toString('hex', start - 5, start), `転送行 ${row}`).toBe('1000015401');
  }
  expect(bin.toString('hex', 0x1b042)).toBe('0001000000100000010029');

  await page.getByRole('button', { name: '転送データ' }).click();
  await expect(page.locator('#dims')).toHaveText('170 × 320 px');
  expect((await saveBin(page)).equals(bin)).toBe(true);
});

test('PNG は表示方向で保存し、転送用 PNG を右に回すと元の BIN に戻る', async ({ page }) => {
  await loadCorners(page);
  const original = await saveBin(page);
  const save = page.getByRole('button', { name: 'PNG 保存' });
  const device = await download(page, save, 'logo-320x170.png');
  expect([device.readUInt32BE(16), device.readUInt32BE(20)]).toEqual([320, 170]);

  await page.getByRole('button', { name: '転送データ' }).click();
  const transfer = await download(page, save, 'logo-170x320.png');
  expect([transfer.readUInt32BE(16), transfer.readUInt32BE(20)]).toEqual([170, 320]);
  await page.locator('#file').setInputFiles({
    name: 'transfer.png', mimeType: 'image/png', buffer: transfer,
  });
  await expect(page.locator('#filename')).toHaveText('transfer.png');
  await page.getByRole('button', { name: '右に90度回転' }).click();
  expect((await saveBin(page)).equals(original)).toBe(true);
});

test('画像の読み込みに失敗しても、直前の編集内容を保存できる', async ({ page }) => {
  await loadCorners(page);
  await page.locator('#bg').fill('#00ff00');
  const edited = await saveBin(page);
  expect(edited.readUInt16BE(0x109)).toBe(0x07e0);

  await page.locator('#file').setInputFiles({
    name: 'broken.png', mimeType: 'image/png', buffer: Buffer.from('broken'),
  });
  await expect(page.getByRole('alert')).toContainText('画像を読み込めませんでした');
  await expect(page.locator('#filename')).toHaveText('corners.png');
  expect((await saveBin(page)).equals(edited)).toBe(true);
});
