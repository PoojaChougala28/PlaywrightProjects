const {test,expect}=require('@playwright/test')
test('newtab',async({browser})=>
{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://www.flipkart.com/");
await page.locator(".b3wTlE").click();
const link=page.locator("[aria-label='Myntra']");
const link1=page.locator("[aria-label='Cleartrip']");
const[newpage,newpage1]=await Promise.all([context.waitForEvent("page"),context.waitForEvent("page"),link.click(),link1.click()
]);

});