const {test,expect}=require('@playwright/test')

test('OrderComplete', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const item='ADIDAS ORIGINAL';
    const email=page.locator("#userEmail");
    const password=page.locator("#userPassword");
    const login=page.locator("#login");
    await email.fill("Aava@gmail.com");
    await password.fill("Test@123");
    await login.click();
    //await page.waitForEvent('networdidle');
    await page.locator(".card-body").first().waitFor();
    const values=await page.locator(".card-body");
    const product=await page.locator(".card-body b").allTextContents();
    console.log(product);
    const count=await values.count();
    console.log(count);
    for (let i=0;i<count;++i){
        if (await values.nth(i).locator("b").textContent()===item){
            await values.nth(i).locator("text= Add To Cart").click();
            break;
            
        }
    
    }
    //await page.pause();
    //Verify the cart item:
    const cart=page.locator("[routerlink='/dashboard/cart']");
    await cart.click();
    const cart_item=await page.locator(".cartSection h3").textContent();
    console.log(cart_item); 
    const email1='Aavya@gmail.com'
    const checkout= await page.locator("text=Checkout").click();
    await page.locator(".input.txt.text-validated").nth(0).fill("1111222233334444");
    await page.locator(".input.ddl").nth(0).selectOption("09");
    await page.locator(".input.ddl").nth(1).selectOption("09");
    await page.locator(".input.txt").nth(1).fill("123");
    await page.locator(".input.txt").nth(2).fill("Test");
    await page.locator(".input.txt").nth(3).fill("rahulshettyacademy");
    await page.locator(".btn.btn-primary.mt-1").click();
    //await page.pause();
    await page.locator(".details__user input").nth(0).fill(email1)
    // slect country from the dropdown:
    
    const country= page.locator("[placeholder='Select Country']");
    await country.click()
    await country.pressSequentially("ind");
    const dropdown= page.locator(".ta-results");
    await dropdown.waitFor();
    const drop_values=await dropdown.locator("button").count()
    for(let k=0;k<drop_values;++k){
        const text=await dropdown.locator("button").nth(k).textContent();
        if(text===" India"){
            await dropdown.locator("button").nth(k).click();
            break;
        }
    }
    //Assertion for the eail is:
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email1)
    //click on place order
    await page.locator(".btnn.action__submit").click();

//Verify the orser sucessfully paced or not
    const messgae=await page.locator(".hero-primary").textContent();
    console.log(messgae);
    const order_id=(await page.locator(".em-spacer-1 label").last().textContent()).trim("|");
    console.log("order id is:",order_id);
    const order_name=await page.locator("tr .title").first().textContent();
    console.log(order_name);
//go to order page and view ur oder details:
    const order_hist=await page.locator("[routerlink='/dashboard/myorders']").last().click();

    await page.locator("tbody tr").first().waitFor();
    const order_table= page.locator("tbody tr");
    const row_count=await order_table.count();
    console.log(row_count)
    for (let a=0;a<row_count;++a){

        const row_id=await order_table.nth(a).locator("th").textContent();
        console.log(row_id);
    
        if(order_id.includes(row_id)){
            await order_table.nth(a).locator("button.btn.btn-primary").click();
            break;
        }
        
    }
    //await page.pause();
    const details= page.locator(".col-text.-main");
    console.log(await details.textContent());
    
    

 });