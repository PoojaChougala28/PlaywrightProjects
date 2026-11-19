const {test,expect}=require('@playwright/test')

test('loginpage', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const email=page.locator("#userEmail");
    const password=page.locator("#userPassword");
    const login=page.locator("#login");
    await email.fill("Aava@gmail.com");
    await password.fill("Test@123");
    await login.click();
    //await page.waitForEvent('networdidle');
    await page.locator(".card-body h5").first().waitFor();
    const product=page.locator(".card-body h5").allTextContents();
    console.log(product);
   
});