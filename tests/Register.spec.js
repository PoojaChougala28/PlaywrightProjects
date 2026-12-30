const {test,expect}=require('@playwright/test');

test('Registerpage',async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator(".text-reset").click();
const fname=page.locator("#firstName");
const lname=page.locator("#lastName");
const email=page.locator("#userEmail");
const phone=page.locator("#userMobile");
const occupation=page.locator("[formcontrolname='occupation']");
const gender=page.locator("[formcontrolname='gender']").nth(1);
const password=page.locator("#userPassword");
const cpassword=page.locator("#confirmPassword");
const check=page.locator("[formcontrolname='required']");
const submit=page.locator("#login");
await fname.fill("test2");
await lname.fill("demo");
await email.fill("Johnabc@gmail.com");
await phone.fill("2233445566");
await occupation.selectOption("Engineer");
await gender.click();
await password.fill("A@a123456");
await cpassword.fill("A@a123456");
await check.click();
await submit.click();
const validation=await page.locator(".headcolor");
await expect(validation).toContainText("Account Created Successfully");


});