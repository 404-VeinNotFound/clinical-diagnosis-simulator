import { expect, test, type Page } from '@playwright/test';

async function startGame(page: Page, mode: 'normal' | 'expert' = 'normal', setting = 'all') {
  await page.goto('/');
  await expect(page.locator('#home-screen')).toBeVisible();
  await expect(page.getByRole('heading', { name: '臨床診斷模擬器' }).first()).toBeVisible();
  await page.locator(`[data-home-mode="${mode}"]`).click();
  await page.locator(`[data-home-setting="${setting}"]`).click();
  await page.locator('#btn-start-game').click();
  await expect(page.locator('#home-screen')).toBeHidden();
  await expect(page.locator('#patient-name')).not.toHaveText('載入中...');
}

test('homepage selects mode and scene before a random patient starts', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#home-screen')).toBeVisible();
  await expect(page.locator('#home-screen')).toContainText('病患由系統隨機安排，不能挑病患');
  await expect(page.locator('[data-home-setting="inpatient"]')).toBeEnabled();
  await expect(page.locator('#home-screen')).toContainText('／1050 案');

  await page.locator('[data-home-mode="expert"]').click();
  await page.locator('[data-home-setting="family-medicine"]').click();
  await expect(page.locator('[data-home-mode="expert"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-home-setting="family-medicine"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#btn-start-game').click();

  await expect(page.locator('#home-screen')).toBeHidden();
  await expect(page.locator('#patient-setting-badge')).toContainText('家醫／門診');
  await expect(page.locator('#setting-select')).toBeDisabled();
  await page.locator('#btn-open-diagnosis').click();
  await expect(page.locator('#expert-search-box')).toBeVisible();
  expect(await page.locator('#diagnosis-options > button').count()).toBeGreaterThan(500);
  expect(consoleErrors).toEqual([]);
});

test('plays one complete case and starts the next patient', async ({ page }) => {
  await startGame(page);
  await expect(page.locator('#patient-cc')).not.toContainText('正在接診下一位病患');
  await expect(page.locator('#ap-text')).toHaveText('100 / 100');
  await expect(page.locator('#vital-hr')).not.toHaveText('--');
  await expect(page.locator('#ecg-canvas')).toBeVisible();

  const firstPatientMrn = await page.locator('#patient-mrn').textContent();

  await page.locator('#history-buttons button').first().click();
  await expect(page.locator('#ap-text')).toHaveText('95 / 100');
  await expect(page.locator('#chat-log')).toContainText('醫師');
  await expect(page.locator('#clue-count-badge')).toHaveText('1');

  // Mode can switch at any time without replacing the patient or resetting progress.
  await page.locator('#btn-mode-expert').click();
  await expect(page.locator('#patient-mrn')).toHaveText(firstPatientMrn ?? '');
  await expect(page.locator('#ap-text')).toHaveText('95 / 100');
  await expect(page.locator('#clue-count-badge')).toHaveText('1');
  await page.locator('#btn-mode-normal').click();
  await expect(page.locator('#patient-mrn')).toHaveText(firstPatientMrn ?? '');

  await page.locator('#tab-btn-physical').click();
  await expect(page.locator('#tab-panel-physical')).toBeVisible();
  await page.locator('#physical-grid > div').first().click();
  await expect(page.locator('#ap-text')).toHaveText('85 / 100');
  await expect(page.locator('#clue-count-badge')).toHaveText('2');

  await page.locator('#tab-btn-labs').click();
  await expect(page.locator('#tab-panel-labs')).toBeVisible();
  await page.locator('#labs-grid > div').first().click();
  await expect(page.locator('#ap-text')).not.toHaveText('85 / 100');
  await expect(page.locator('#clue-count-badge')).toHaveText('3');

  await page.locator('#tab-btn-notes').click();
  await expect(page.locator('#notes-list > div')).toHaveCount(3);

  // Scene stays locked during the case so the patient cannot be rerolled.
  await expect(page.locator('#setting-select')).toBeDisabled();
  await expect(page.locator('#btn-mode-expert')).toBeEnabled();

  await page.locator('#btn-open-diagnosis').click();
  await expect(page.locator('#diagnosis-modal')).toBeVisible();
  await expect(page.locator('#diagnosis-options > button')).toHaveCount(5);
  await expect(page.locator('#btn-confirm-diag')).toBeDisabled();

  // Switching inside the diagnosis modal keeps the same patient; having seen
  // normal options removes the expert multiplier for this case.
  await page.locator('#diag-mode-expert').click();
  await expect(page.locator('#expert-search-box')).toBeVisible();
  await expect(page.locator('#diag-modal-desc')).toContainText('不適用 1.5 倍積分');
  await page.locator('#diag-mode-normal').click();
  await expect(page.locator('#diagnosis-options > button')).toHaveCount(5);

  await page.locator('#diagnosis-options > button').first().click();
  await expect(page.locator('#btn-confirm-diag')).toBeEnabled();
  await page.locator('#btn-confirm-diag').click();

  await expect(page.locator('#result-modal')).toBeVisible();
  await expect(page.locator('#result-title')).toContainText(/診斷正確|診斷錯誤/);
  await expect(page.locator('#res-correct-diag')).not.toHaveText('--');
  await expect(page.locator('#res-key-clues li').first()).toBeVisible();
  await expect(page.locator('#stat-accuracy')).toContainText(/0%|100%/);

  await page.locator('#btn-next-patient').click();
  await expect(page.locator('#result-modal')).toBeHidden();
  await expect(page.locator('#ap-text')).toHaveText('100 / 100');
  await expect(page.locator('#clue-count-badge')).toHaveText('0');
  await expect(page.locator('#patient-mrn')).not.toHaveText(firstPatientMrn ?? '');
});

test('expert search and next-case scene selection work between cases', async ({ page }) => {
  await startGame(page);

  await page.locator('#btn-open-diagnosis').click();
  await page.locator('#diagnosis-options > button').first().click();
  await page.locator('#btn-confirm-diag').click();
  await expect(page.locator('#result-modal')).toBeVisible();

  await page.locator('#next-mode-select').selectOption('expert');
  await page.locator('#next-setting-select').selectOption('family-medicine');
  await page.locator('#btn-next-patient').click();
  await expect(page.locator('#patient-setting-badge')).toContainText('家醫／門診');

  await page.locator('#btn-open-diagnosis').click();
  await expect(page.locator('#expert-search-box')).toBeVisible();
  expect(await page.locator('#diagnosis-options > button').count()).toBeGreaterThan(500);
  await page.locator('#expert-search-input').fill('社區型肺炎');
  await expect(page.locator('#diagnosis-options')).toContainText('社區型肺炎');
  await page.locator('#btn-cancel-diagnosis').click();
  await expect(page.locator('#diagnosis-modal')).toBeHidden();
});


test('settings interface filters difficulty, specialty, age, and abnormal markers', async ({ page }) => {
  await page.goto('/');
  await page.locator('#btn-open-settings-home').click();
  await expect(page.locator('#settings-modal')).toBeVisible();
  await expect(page.locator('#settings-modal-match-count')).toHaveText(/^[0-9]+ 案$/);
  await expect(page.locator('[data-settings-difficulty="L4"]')).toBeEnabled();

  await page.locator('[data-settings-difficulty="L1"]').click();
  await expect(page.locator('#settings-modal-match-count')).toHaveText(/^[0-9]+ 案$/);
  await page.locator('#settings-specialty-select').selectOption('ophthalmology');
  await expect(page.locator('#settings-summary')).toContainText('眼科');
  await page.locator('[data-settings-age="older-adult"]').click();
  await page.locator('#settings-show-abnormal').uncheck();
  await expect(page.locator('#settings-summary')).toContainText('隱藏異常標記');
  await page.locator('#btn-apply-settings').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  await expect(page.locator('#settings-match-count')).toContainText('符合條件');

  await page.locator('#btn-start-game').click();
  await expect(page.locator('#home-screen')).toBeHidden();
  await expect(page.locator('#vital-flag-hr')).toHaveText('');
  await page.locator('#btn-open-settings').click();
  await expect(page.locator('#settings-modal')).toBeVisible();
  await page.locator('#btn-reset-settings').click();
  await expect(page.locator('#settings-modal-match-count')).toHaveText(/^[0-9]+ 案$/);
});


test('settings still work when embedded sandbox blocks localStorage', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Blocked', 'SecurityError'); },
    });
  });
  await page.goto('/');
  await page.locator('#btn-open-settings-home').click();
  await page.locator('[data-settings-setting="emergency"]').click();
  await expect(page.locator('#settings-modal-match-count')).toHaveText(/^[0-9]+ 案$/);
  await page.locator('[data-settings-difficulty="L1"]').click();
  await expect(page.locator('#settings-modal-match-count')).toHaveText(/^[0-9]+ 案$/);
  await page.locator('#settings-specialty-select').selectOption('emergency');
  await expect(page.locator('#settings-summary')).toContainText('急診醫學');
  await page.locator('#btn-apply-settings').click();
  await page.locator('#btn-start-game').click();
  await expect(page.locator('#patient-setting-badge')).toContainText('急診');
});
