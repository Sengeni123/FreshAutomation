import { test, expect } from '@playwright/test';
import xlsx from 'xlsx';

// ***********************Excel Read*********************
const workbook = xlsx.readFile('./tests/Data/RestdAllState.xlsx');
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = xlsx.utils.sheet_to_json(sheet);
console.log(data); 

// ***********************Excel Read*********************
test('Excel data based automation', async ({ page }) => {
    await page.goto('https://www.landydev.com/#/auth/login');

// test('test', async ({ page }) => {
//    await page.goto('https://www.landydev.com/#/auth/login', {
    await page.waitForLoadState('networkidle');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('sengeni@stepladdersolutions.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.goto('https://www.landydev.com/#/pages/riskPolicySearch');
  // *****************************Risk tab***************************
  // await page.getByRole('searchbox', { name: 'Search...' }).click();
  // await page.getByRole('searchbox', { name: 'Search...' }).fill('mobi002');
  // await page.locator('#search').first().click();
  // await page.getByText('MOBI002', { exact: true }).click();
  // await page.getByRole('link', { name: 'Notes' }).click();
  // await page.getByRole('link', { name: 'MOBI002' }).click();
  // *******************************************************************
  for (const row of data) {
  await page.getByRole('button', { name: '   New Application' }).click();
  await page.getByLabel('State').selectOption(row.AppState);
  await page.locator('#state').nth(1).selectOption(row.AppLineofBusiness);
  const producerAL = page.getByRole('textbox', { name: 'Pick a producer' });
  await producerAL.click();
  await producerAL.type('hhl');
  await page.waitForTimeout(3000);
  await page.getByText('HHL01-A, Herbert H. Landy').click();
  await page.getByRole('textbox', { name: 'Search Firm Name' }).click();
  await page.getByRole('textbox', { name: 'Search Firm Name' }).type(row.FirmName);
  const locationAL = page.getByRole('textbox', { name: 'Sizing example input' }).first();
  await locationAL.click();
  await locationAL.type(row.Location);
  await page.waitForTimeout(3000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  

  // await page.locator('input[name="effDate1"]').type(row.EffectiveDate);
  // await page.locator('input[name="effDate1"]').fill('2026-01-06');
  await page.getByLabel('Retroactive Date ---Choose an').selectOption(row.PriorCheck);
  await page.getByRole('button', { name: 'save & Close' }).click();
  await page.getByText('Application Details').click();
  await page.getByPlaceholder('Full Time').click();
  await page.getByPlaceholder('Full Time').fill('12');
  await page.locator('select[name="typeOfFirmReId"]').selectOption('1');
  await page.getByRole('button', { name: 'save & Close' }).click();
  await page.waitForTimeout(3000);
  await page.getByText('Areas of Practice').click();
  await page.locator("(//ngx-rev-trans//table)[1]//tr[1]/td[3]").click();
  await page.getByRole('textbox').first().press('ArrowLeft');
  await page.getByRole('textbox').first().press('ArrowLeft');
  await page.getByRole('textbox').first().press('ArrowLeft');
  await page.locator("(//ngx-rev-trans//table)[1]//tr[1]/td[3]").type("60000");
  await page.locator("(//ngx-rev-trans//table)[1]/tbody/tr[1]/td[4]//input").click();
  await page.locator("(//ngx-rev-trans//table)[1]/tbody/tr[1]/td[4]//input").type("22");
  await page.getByRole('button', { name: 'save & Close' }).click();
  await page.waitForTimeout(3000);
  await page.locator('nb-accordion-item-header').filter({ hasText: 'Quote Selection &' }).click();
  await page.locator('span').filter({ hasText: 'Pick a Limit' }).first().click();
  await page.getByText('$ 100,000 / $').click();
  await page.locator('div').filter({ hasText: /^Special Provisions$/ }).nth(2).click();
  await page.locator('span').filter({ hasText: 'Pick a Deductible' }).first().click();
  await page.getByText('$ 1,000', { exact: true }).click();
  await page.getByText('Pick a Limit Type').click();
  await page.getByText('CEIL').click();
  await page.getByText('Pick a Deductible Type').click();
  await page.getByText('Loss & Expense').click();
  await page.getByRole('button', { name: 'save & Close' }).click();
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: ' Rate' }).click();
  await page.waitForLoadState('networkidle');
  await page.locator('//tbody/tr[1]/td[2]/button[3]').click();
  await page.locator('div input#minDate').fill('2026-01-06');
  await page.locator('button#save').click();
  await page.locator('button#sendMail > span').click();
  await page.waitForLoadState('networkidle');
 await page.locator("div[class='col-sm-6 ng-star-inserted'] td[class='ng-star-inserted']").click();
  await page.waitForTimeout(3000);
  await page.locator('//*[@id="moveToAccounting"]').click();
  await page.locator('//*[@id="accounting"]').click();
  await page.waitForTimeout(3000);
  await page.getByRole('link', { name: 'Payment', exact: true }).click();
  await page.waitForLoadState('networkidle');
  await page.locator('body').filter({ hasText: '$508.00' }).click();
  await page.locator('body').press('ControlOrMeta+c');
  await page.locator('#paymentReceived3').click();
  await page.locator('#paymentReceived3').press('ArrowLeft');
  await page.locator('#paymentReceived3').press('ArrowLeft');
  await page.locator('#paymentReceived3').press('ArrowLeft');
  await page.locator('#paymentReceived3').type('508.00');
  await page.locator('#checkNumber').click();
  await page.locator('#checkNumber').fill('253489');
  await page.getByRole('button', { name: 'Autofill  ($508.00)' }).click();
  await page.getByRole('button', { name: 'Save  & Issue' }).click();
  await page.getByRole('button', { name: 'Okay' }).click();
  await page.getByRole('link', { name: 'Accounting' }).click();
  await page.getByRole('link', { name: 'Policy Queued' }).click();
  await page.getByRole('row', { name: 'RESTD AL YELL002 Yellow test' }).getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Issue Policy' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.getByRole('link', { name: 'Underwriting' }).click();
  await page.getByText('YELL002').click();
  await page.getByRole('link', { name: 'YELL002' }).click();
  }
});