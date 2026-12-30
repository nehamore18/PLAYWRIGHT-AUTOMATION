const {expect}= require('@playwright/test'); 
class CheckoutProductPage{

constructor(page)
{
   this.page=page;
   this.itemList=page.locator("div li");
   this.checkoutButton=page.locator("text=Checkout");
   this.countryDropdown=page.locator("input[placeholder*='Country']");
   this.countryDropdownresults=page.locator(".ta-results");
   this.placeOrderButton=page.locator(".action__submit");
   this.validateEmailText=page.locator("div.user__name [type='text']");
   

}

async VerifyProductDisplay(productName)
{
    await this.getProductName(productName).first().waitFor();
    const bool=this.getProductName(productName).isVisible();
    expect(bool).toBeTruthy();

}   

getProductName(productName)
{
    return this.page.locator("h3:has-text('"+productName+"')");
}

async CheckoutProduct()
{
await this.checkoutButton.click();
}

async validateUserCountry(SearchCounrtyCode,CountryName)
{
    await this.countryDropdown.pressSequentially(SearchCounrtyCode);
    //const dropdown=await this.countryDropdownresults;
    await this.countryDropdownresults.waitFor();
    const optionsCount=await this.countryDropdownresults.locator("button").count();
    for(let i=0;i<optionsCount;i++)
    {
       const text =await this.countryDropdownresults.locator("button").nth(i).textContent();
       if(text.trim()===CountryName)
       {
        await this.countryDropdownresults.locator("button").nth(i).click();
        break;
       }
    }
}
    async validateuseremail(email)
    {
       await expect(this.validateEmailText.first()).toHaveText(email);
    }  

async navigatePlaceOrderPage()
{
    await this.placeOrderButton.click();
}

}
module.exports={CheckoutProductPage};