import {LoginPage} from './LoginPage.ts';
import {DashBoardPage} from './DashBoardPage.ts';
import{CheckoutProductPage} from './CheckoutProductPage.ts';
import {OrderHistoryPage} from './OrderHistoryPage.ts';
import{Page} from '@playwright/test';

export class POManager
{
loginpage:LoginPage;
dashboardPage:DashBoardPage;
checkoutPage:CheckoutProductPage;
orderhistory:OrderHistoryPage;
page:Page;

constructor(page:any)
{
  this.page=page;
 this.loginpage =new LoginPage(this.page);
 this.dashboardPage=new DashBoardPage(this.page);
 this.checkoutPage=new CheckoutProductPage(this.page);
 this.orderhistory=new OrderHistoryPage(this.page);

}

getLoginPage()
{
    return this.loginpage;
}

getDashboardPage()
{
    return this.dashboardPage;

}
getcheckoutPage()
{
    return this.checkoutPage;

}
getOrderHistoryPage()
{
    return this.orderhistory;

}
}
module.exports={POManager};