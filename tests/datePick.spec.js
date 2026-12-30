const{test,expect}=require('@playwright/test');
const selectDate=require('./Utils/datePick');
test("Practice test",async({page})=>{
await page.goto("https://rahulshettyacademy.com/dropdownsPractise/");
await page.locator("#ctl00_mainContent_ddl_originStation1_CTXT").click();
const Bcity= page.locator("#ctl00_mainContent_ddl_originStation1_CTNR");
await Bcity.getByText('Goa (GOI)').click();
await page.locator("#ctl00_mainContent_ddl_destinationStation1_CTXT").click();
const Dcity= page.locator("#ctl00_mainContent_ddl_destinationStation1_CTNR");
await Dcity.getByText('Delhi (DEL)').click();
await page.locator("#ctl00_mainContent_view_date1").click();
//date picker
await selectDate(page,0,'10',"March","2020");
await page.pause();
await page.locator("#ctl00_mainContent_view_date2").click()
await selectDate(page,0,'12',"March","2020");
});