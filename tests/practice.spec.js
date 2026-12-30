const {test,expect}=require('@playwright/test');
test("demo",async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.pause();
await page.getByPlaceholder("Type to Select Countries").pressSequentially("india");
const country=await page.locator(".ui-menu-item-wrapper").all();
for(let select of country){
 let text=await select.textContent();
 if (text==='India')
    await  select.click();
}
await page.getByRole('combobox').selectOption('option2')

});