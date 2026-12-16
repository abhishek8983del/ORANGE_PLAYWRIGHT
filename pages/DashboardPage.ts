import { Page, Locator } from '@playwright/test'

export class DashboardPage {
    private page: Page;
    private dashboardTitle: Locator;
    private inputSearch: Locator;
    private searchedResult: Locator;
    private directoryTitle: Locator;
    private directoryMenuItem: Locator;
    private locationText:Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardTitle = this.page.getByRole('heading', { name: 'Dashboard' });
        this.inputSearch = this.page.getByPlaceholder('Search');
        this.searchedResult = this.page.locator('ul.oxd-main-menu li');
        this.directoryTitle = this.page.locator('h6', { hasText: 'Directory' });
        this.directoryMenuItem = this.page.getByRole('link', { name: 'Directory' })
        this.locationText=this.page.locator('ul.oxd-chart-legend').nth(1).locator('li')
    }
    async isDashboardPageVisible(): Promise<boolean> {
        await this.dashboardTitle.waitFor({ state: 'visible' });
        return await this.dashboardTitle.isVisible();
    }

    async searchMenuItem(searchItem: string): Promise<void> {
        await this.inputSearch.fill(searchItem);
    }
    async clickSearchedItem(menuItem: string): Promise<void> {
        await this.searchedResult.filter({ hasText: menuItem }).click();
    }
    async isDirectoryPageVisible(): Promise<boolean> {
        await this.directoryTitle.waitFor({ state: 'visible' });
        return await this.directoryTitle.isVisible();
    }
    async clickOnDirectoryMenuItem(): Promise<void> {
        await this.directoryMenuItem.click();
    }
    async isLocationVisible(location:string):Promise<boolean>{
        const locationItem=this.locationText.filter({hasText:location})
        await locationItem.waitFor({state:'visible'});
        return locationItem.isVisible()
    }
}