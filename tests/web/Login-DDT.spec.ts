import { parse } from 'csv-parse/sync'
import fs from 'fs'
import { expect, test } from '@playwright/test';
import dotenv from 'dotenv'
import { DashboardPage } from '../../pages/DashboardPage';

dotenv.config();
const APP_URL = process.env.WEB_APP_URL!;
interface LoginData {
    username: string;
    password: string;
    expected:string;
}

const csvPath = 'testdata/orange_logindata.csv';
const fileContent = fs.readFileSync(csvPath, 'utf-8')
const records: LoginData[] = parse(fileContent,
    {
        columns: true,
        skip_empty_lines: true
    }
)

test.describe('Login Data driven test', () => {
    for (const data of records) {
        test(`Login test with username: "${data.username}" and password: "${data.password}"`, async ({ page }) => {
            const dashboardPage = new DashboardPage(page);
            await page.goto(APP_URL);
            await page.getByPlaceholder('Username').fill(data.username);
            await page.getByPlaceholder('Password').fill(data.password);
            await page.getByRole('button', { name: 'Login' }).click();
            if(data.expected==='success'){
                expect(await dashboardPage.isDashboardPageVisible()).toBeTruthy()
            }
            else{
                await expect(page.getByText('Invalid credentials')).toBeVisible();
            }
            
        })
    }
})

