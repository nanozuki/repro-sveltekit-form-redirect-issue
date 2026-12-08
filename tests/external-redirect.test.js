import { expect, test } from '@playwright/test';

for (const [path, kind] of [
  ['/', 'an enhanced remote form'],
  ['/native', 'a native form (workaround)'],
]) {
  test(`${kind} redirecting to another origin leaves without showing an error page`, async ({ page }) => {
    const errors = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    const remote = [];
    page.on('request', (request) => request.url().includes('/_app/remote/') && remote.push(request.url()));
    const failed = [];
    page.on('requestfailed', (request) => failed.push(`${request.url()} ${request.failure()?.errorText}`));

    await page.goto(path);
    await expect(page.getByText(/Server time:/)).toBeVisible();
    await page.getByRole('button', { name: 'Continue to the external site' }).click({ noWaitAfter: true });

    // The external site takes 3 s to respond, so for now the old page is what the user sees.
    await page.waitForTimeout(1500);
    const body = await page.locator('body').innerText();
    console.log(JSON.stringify({ path, body, remote, failed, errors }));

    expect(body).not.toContain('Internal Error');
    await expect(page.getByRole('heading', { name: 'External site' })).toBeVisible({ timeout: 10_000 });
  });
}
