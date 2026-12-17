import fs from 'fs'
import { expect, test } from '@playwright/test';
import dotenv from 'dotenv'
import { DashboardPage } from '../../pages/DashboardPage';

const jsonPath: string = 'testdata/orange_logindata.json'
const loginData: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))
dotenv.config();
const APP_URL = process.env.WEB_APP_URL!;

test.describe('Login JSON Data driven test', () => {
    for (const { username, password, expected } of loginData) {
        test(`Login test with username: "${username}" and password: "${password}"`, async ({ page }) => {
            const dashboardPage = new DashboardPage(page);
            await page.goto(APP_URL);
            await page.getByPlaceholder('Username').fill(username);
            await page.getByPlaceholder('Password').fill(password);
            await page.getByRole('button', { name: 'Login' }).click();
            if (expected === 'success') {
                expect(await dashboardPage.isDashboardPageVisible()).toBeTruthy()
            }
            else {
                await expect(page.getByText('Invalid credentials')).toBeVisible();
            }

        })
    }
})
