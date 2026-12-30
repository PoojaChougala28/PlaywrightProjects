const {test,expect}=require('@playwright/test');
let webcontext;
//Reading token from json 
const fs = require('fs');
const rawjson = fs.readFileSync('state.json', 'utf-8');
const statedata = JSON.parse(rawjson);
const token=statedata.origins[0].localStorage[0].value;

let eventpayload={"title":"Music concert","description":"","category":"Concert","venue":"Laxmi lawn, wagholi","city":"Pune","eventDate":"2026-11-28T09:15:00.000Z","price":100,"totalSeats":500};

test.beforeAll('Eventbookinglogin', async({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://eventhub.rahulshettyacademy.com/");
await page.locator("#email").fill("poojaachougala28@gmail.com");
await page.locator("#password").fill("Test@12345");
await page.locator("#login-btn").click();
await expect(page.locator(".text-indigo-200")).toHaveText("Amazing Events");
await context.storageState({path:'state.json'});
webcontext = await browser.newContext({storageState:'state.json'});
const token=webcontext.value;
console.log(token);
});

test("Event handling", async({request})=>{
    const page=await webcontext.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/");
   
    const event=await page.locator("#nav-events").click();
    await page.pause();
    
    const eventrequest=await request.post("https://api.eventhub.rahulshettyacademy.com/api/events", {data:eventpayload,
        headers:{'content-type':'application/json','authorization':`Bearer ${token}`}}
    );
    let eventresponse=await eventrequest.json();
    console.log(eventresponse);
    const data=eventresponse.data;
    const id=data.id;
    console.log(id);
    expect(eventresponse.success).toBe(true);
    expect(data.totalSeats).toBe(500);

})
