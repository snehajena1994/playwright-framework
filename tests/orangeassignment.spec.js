import{test,expect} from "@playwright/test";
test("Verify title of the page", async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.getByRole("textbox",{name:"username"}).fill("Admin");
await page.getByRole("textbox",{name:"password"}).fill("admin123");
//await page.locator("form[name=Login]")
await page.getByRole("button",{name:"Login"}).click();
await expect(page).toHaveTitle("OrangeHRM");
await page.waitForTimeout(5000);
//const form= page.locator("form[]")
});