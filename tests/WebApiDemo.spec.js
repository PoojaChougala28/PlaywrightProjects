const {test,expect,request}=require('@playwright/test')
const {APIUtils}=require('./Utils/APIUtils');
const loginpayload={userEmail: "Aava@gmail.com", userPassword: "Test@123"};
const order_payload={orders: [{country: "Argentina", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let response;
test.beforeAll(async()=>{

        const context=await request.newContext();
        const apiutil=new APIUtils(context,loginpayload);
        response=await apiutil.create_order(order_payload);
});
test('WebAPIDemo', async ({page})=>
{
    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    }, response.token);
await page.goto("https://rahulshettyacademy.com/client");
//go to order page and view ur oder details:
    const order_hist=await page.locator("[routerlink='/dashboard/myorders']").click();

    await page.locator("tbody tr").first().waitFor();
    const order_table= page.locator("tbody tr");
    const row_count=await order_table.count();
    console.log(row_count)
    for (let a=0;a<row_count;++a){

        const row_id=await order_table.nth(a).locator("th").textContent();
        console.log(row_id);
    
        if(response.order_id.includes(row_id)){
            await order_table.nth(a).locator("button.btn.btn-primary").click();
            break;
        }
        
    }
    await page.pause();
    const details= page.locator(".col-text.-main");
    console.log(await details.textContent());
    
    

 });