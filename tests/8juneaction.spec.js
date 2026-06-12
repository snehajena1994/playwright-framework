/*Assignment:
1. Goto https://nichethyself.com/tourism/customised.html
2. Enter Fullname and enter email address
3. Flights with snacks provided - select No
4. Drop down select "Home Stay".
5. Checkbox - select England
6. Verify that Switzerland checkbox is disabled.
7. Click on Submit button
*/

import{test,expect} from "@playwright/test";
test("Validating actions on page", async({page})=>{
await page.goto("https://nichethyself.com/tourism/customised.html");
await page.getByRole("textbox",{name:'Full name'}).fill("Sneha");
await page.locator("form[name='internationalf'] input#fullname").fill("abc.xyz@gmail.com");
await page.getByRole("radio",{name:'No'}).click();
await page.getByRole("combobox").selectOption("Home Stay");
await page.getByRole("checkbox",{name:'England'}).check();
await expect(page.getByRole("checkbox",{name:'Switzerland'})).not.toBeChecked();
await page.getByRole("button",{name:'Submit'}).click();

await page.waitForTimeout(3000);

//css- form[name="internationalf"] input:nth-of-type(2)
//css- form[name="internationalf"] input#fullname
});