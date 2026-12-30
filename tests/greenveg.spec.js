const {test,expect}=require('@playwright/test');
test('vegitableshop',async({page})=>
    {
    const veg="Cauliflower - 1 Kg";
    const quantity="10";
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    const product=await page.locator(".products .product ");
    
    const count=await product.count();
    for (let i=0; i<count;i++)
{
    await product.nth(i).locator(".product-name").first().waitFor();
    const item=await product.nth(i).locator(".product-name").textContent();
    if(veg.includes(item)){
       await product.nth(i).locator(".quantity").fill(quantity);
        await product.nth(i).locator(" [type='button']").click();
        await expect(product.locator(".added")).toHaveText("✔ ADDED");
        
       break;
    }
}
await page.locator("[alt='Cart']").click();
        await expect(await page.locator(".product-total .quantity").nth(0)).toContainText(quantity);
        await expect(await page.locator(".product-info .product-name").first()).toContainText(veg);
await page.locator("button:has-text('PROCEED TO CHECKOUT')").click();

await page.locator(".promoCode").fill("rahulshettyacademy");

await page.locator(".promoBtn").click();
await page.locator(".promoInfo").waitFor();
await expect (page.locator(".promoInfo")).toContainText("Code applied ..!");
await page.locator("button:has-text('Place Order')").click();
await page.locator("select").selectOption("India");
await page.locator(".chkAgree").click();
await page.locator("button:has-text('Proceed')").click();
await expect(page.locator(".wrapperTwo span").nth(0)).toContainText("Thank you, your order has been placed successfully ");
});