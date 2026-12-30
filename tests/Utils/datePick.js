async function selectDate(page, index, date, month, year){
while(true){
const current_year=await page.locator(".ui-datepicker-year").nth(index).textContent();
const current_month=await page.locator(".ui-datepicker-month").nth(index).textContent();
if(current_month===month && current_year===year){
    break;
}
await page.locator(".ui-icon.ui-icon-circle-triangle-e").click();
}
const current_date=await page.locator(".ui-datepicker-calendar").nth(index).locator("a").all();
for(const dt of current_date){
    if(await dt.textContent()===date){
        await dt.click();
        break;
    }
}

}
module.exports=selectDate;