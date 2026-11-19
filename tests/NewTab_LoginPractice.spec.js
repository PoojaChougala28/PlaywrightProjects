const {test,expect}=require('@playwright/test')
test('loginPractice_newTab',async({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const link=page.locator("[href*='documents-request']");
    const [newpage]=await Promise.all([context.waitForEvent("page"),link.click()]);
    //const newtab=newpage.locator(".inner-box h1");
    await expect(newpage.locator(".inner-box h1")).toHaveText("Documents request");
    const text=await newpage.locator("strong a").textContent();
    console.log(text);
    const newtext=text.split("@");
    console.log(newtext);
    const value=newtext[1];
    console.log(value);

    const username=page.locator("#username");
    await username.fill(value);
    console.log(await username.inputValue())
}
);
