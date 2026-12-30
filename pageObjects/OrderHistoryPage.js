const {test,expect}= require('@playwright/test'); 

class OrderHistoryPage{

constructor(page)
{
   this.page=page; 
   this.orderText=page.locator(".hero-primary");
   this.orderID=page.locator(".em-spacer-1 .ng-star-inserted");
   this.myOrders=page.locator("button[routerlink*='myorders']");
   this.rows=page.locator("tbody tr");
   this.orderDetails=page.locator(".col-text");


}

async verifyOrder()
{
    await expect(this.orderText).toHaveText(" Thankyou for the order. ");
    const orderId=this.orderID.textContent();
    return orderId;
    
}

async navigateToOrderHistoryPage()
{
    await this.myOrders.click();
       await this.page.locator("tbody").waitFor();
}

async verifyOrderDetails(orderId)
{
       await this.rows.count();
       
       for(let i=0;i<this.rows.count;i++)
      {       
        const rowOrderId=await this.rows.nth(i).locator("th").textContent();
          if(orderId.includes(rowOrderId));
          {
            await this.rows.nth(i).locator("button").first().click();
            break;
          }
       }
    }

}

module.exports={OrderHistoryPage};