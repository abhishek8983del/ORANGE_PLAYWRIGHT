import { test, expect } from '@playwright/test'
import dotenv from 'dotenv'
import { DashboardPage } from '../../pages/DashboardPage';
import { LoginPage } from '../../pages/LoginPage';
import mockedLocations from '../../testdata/product_network_data.json';

dotenv.config();
const APP_URL = process.env.WEB_APP_URL!;
const APP_USERNAME = process.env.APP_USERNAME!;
const APP_PASSWORD = process.env.APP_PASSWORD!;

test('mock locations', async ({ page }) => {
    await page.route('**/api/v2/dashboard/employees/locations', route => {
        route.fulfill({ json:mockedLocations })
    });
    await page.goto(APP_URL)

    const loginPage = new LoginPage(page)
    const dashboardPage = new DashboardPage(page);
    await loginPage.login(APP_USERNAME, APP_PASSWORD);
    expect(await dashboardPage.isDashboardPageVisible()).toBeTruthy()
    expect(await dashboardPage.isLocationVisible('India R&D')).toBeTruthy()
})

