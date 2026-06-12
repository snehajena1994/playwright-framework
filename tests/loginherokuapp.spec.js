import{test,expect} from "@playwright/test"
test("Verify title of Herokuapp page", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.locator("input[id='username']").fill("tomsmith");
    await page.locator("input[id='password']").fill("SuperSecretPassword!");
    await page.locator('form[name="login"] button').click();
    await expect(page).toHaveTitle("The Internet");
    await page.screenshot({path: "screenshots/theinternet.png"});
    await page.waitForTimeout(5000);


});