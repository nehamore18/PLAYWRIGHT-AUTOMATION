import{expect,Page,Locator} from'@playwright/test'; 
export class CheckoutProductPage{
    page:Page;
    itemList:Locator;
    checkoutButton:Locator;
    countryDropdown:Locator;
    countryDropdownresults:Locator;
    placeOrderButton:Locator;
    validateEmailText:Locator;


constructor(page:Page)
{
   this.page=page;
   this.itemList=page.locator("div li");
   this.checkoutButton=page.locator("text=Checkout");
   this.countryDropdown=page.locator("input[placeholder*='Country']");
   this.countryDropdownresults=page.locator(".ta-results");
   this.placeOrderButton=page.locator(".action__submit");
   this.validateEmailText=page.locator("div.user__name [type='text']");
   

}

async VerifyProductDisplay(productName:string)
{
    await this.getProductName(productName).first().waitFor();
    const bool=this.getProductName(productName).isVisible();
    expect(bool).toBeTruthy();

}   

getProductName(productName:string)
{
    return this.page.locator("h3:has-text('"+productName+"')");
}

async CheckoutProduct()
{
await this.checkoutButton.click();
}

async validateUserCountry(SearchCounrtyCode:string,CountryName:string)
{
    await this.countryDropdown.pressSequentially(SearchCounrtyCode);
    //const dropdown=await this.countryDropdownresults;
    await this.countryDropdownresults.waitFor();
    const optionsCount=await this.countryDropdownresults.locator("button").count();
    for(let i=0;i<optionsCount;i++)
    { 
        let text:any;
       text =await this.countryDropdownresults.locator("button").nth(i).textContent();
       if(text.trim()===CountryName)
       {
        await this.countryDropdownresults.locator("button").nth(i).click();
        break;
       }
    }
}
    async validateuseremail(email:string)
    {
       await expect(this.validateEmailText.first()).toHaveText(email);
    }  

async navigatePlaceOrderPage()
{
    await this.placeOrderButton.click();
}

}
module.exports={CheckoutProductPage};