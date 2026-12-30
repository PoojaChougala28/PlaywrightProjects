const{test,expect}=require('@playwright/test')
test('Boarding',async({page})=>{
await page.goto("https://www.google.com/aclk?sa=L&pf=1&ai=DChsSEwig4rqZ_ZqYAxXUMYMDHVgjHUgYACICCAEQABoCc2Y&co=1&ase=2&gclid=CjwKCAiAn4XYBhA-EiwA8176FRSLIvNs9dAp-DkLbATqKPJ4jOOpPnwWTl02bA3WBZQTAbMhfebwfhoCTxEQAvD_BwE&cid=CAAS3QHkaGS1rhNsA4uM_FVf3PX7c9KF0Oujg3N-aJstYh48JPI2zARC0htcFwudleaEIXFHRj99ps_SQvr5XD1OZm2TXxRD3CdUjS5gYBZUsYcUWZMOiVu6J9mW3m-EnLjIwZ7F2A_AexbDdz7_Yam5v9YykisLBA7sF1e5GAKDbu9CB6JgrQVyuK9altjwkrukpkPH2P8s_Axrt9dhWMB6LALXixvrUHetkpyh68nMJ5dzV31Tel4pxCZ3jNamLrkTrZ-LIpsV-hR8F0NxkbLhiOZm7Hn372CalmPNO4c2iQ&cce=2&category=acrcp_v1_32&sig=AOD64_1EnfDkZex6-UezvtYzt-2P6ilo9A&q&nis=4&adurl=https://www.redbus.in/?gad_source%3D1%26gad_campaignid%3D22513880550%26gclid%3DCjwKCAiAn4XYBhA-EiwA8176FRSLIvNs9dAp-DkLbATqKPJ4jOOpPnwWTl02bA3WBZQTAbMhfebwfhoCTxEQAvD_BwE&ved=2ahUKEwjp_bSZ_ZqYAxUCzDgGHS_qFzEQ0Qx6BAgaEAE");
const board='Wakad';
const dest='Anand Rao CircleBengaluru';
const b_point=await page.locator("#srcinput");
await b_point.pressSequentially("Pune");
await page.locator(".treeViewContainer___b8e0da .suggestion-item .listHeader___a6ff38").first().waitFor();
const list= await page.locator(".treeViewContainer___b8e0da .suggestion-item .listHeader___a6ff38").all();

for( let boarding of list){
    const option=await boarding.textContent();
    //console.log(option)
    if(board.includes(option)){
        await boarding.click();
        break;
    }
}
// await page.pause();
//select destination
await page.locator("#destinput").pressSequentially("Bengaluru");
await page.locator(".treeViewContainer___b8e0da .leftContent___3e600b").first().waitFor();
const dest_value = await page.locator(".treeViewContainer___b8e0da .leftContent___3e600b").all();
for (let destination of dest_value){
    const text=await destination.textContent();
    //console.log(text)
    if(dest.includes(text)){
        await destination.click();
        break;

    }
}

await page.locator(".dateInputWrapper___f110ae").click();
const date="12";
const month="December";
const year='2026';

//select month and year
while(true){
const selected_val=await page.locator(".monthYear___ec497e").textContent();

if (selected_val.includes(month) && selected_val.includes(year)){
    break;
}

    await page.locator(".right___71571c ").click();

}
await page.locator(".calendarDate").first().waitFor()
const dates= await page.locator(".calendarDate").all();
for(let dt of dates){
    const select_dt=await dt.textContent();
    if (select_dt==date){
        await dt.click();
        break;
    }
}
await page.locator(".searchButtonWrapper___590973 ").click();
await page.locator(".sectionWrapper__ind-search-styles-module-scss-AITjK  ul li .fareWrapper___cc4e50 ").first().waitFor();
const fare= await page.locator(".sectionWrapper__ind-search-styles-module-scss-AITjK  ul li .fareWrapper___cc4e50 ").allTextContents();
console.log(fare);
await page.locator("[class*='sortOption__ind-search-styles-module-scss-v-Rt5'] div:has-text('Price')").click();
await page.locator(".sectionWrapper__ind-search-styles-module-scss-AITjK  ul li .fareWrapper___cc4e50 ").first().waitFor();
const sorted_fare= await page.locator(".sectionWrapper__ind-search-styles-module-scss-AITjK  ul li .fareWrapper___cc4e50 ").allTextContents();
console.log(sorted_fare);

//select firsdt bus
await page.locator("div ul li li button:has-text('View seats')").first().waitFor();
await page.locator("div ul li li button:has-text('View seats')").nth(0).click();
await page.pause();
//seat slection
await page.locator("div[class*='seatsContainer'] span[role='button']").first().waitFor();
const seats=await page.locator("div[class*='seatsContainer'] span[role='button']").all();
for (let seat of seats){
    const seat_id=await seat.getAttribute("id");
    console.log(seat_id)
    const enable=await seat.getAttribute("aria-disabled");
    const label=await seat.getAttribute("aria-label");
    if (enable==='true'){
        console.log(seat_id + "is unvailable");
    }
    else{
       await seat.click();
        break;
        
    }
 }
});