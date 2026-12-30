const {LoginPage}=require('./LoginPage');
const{DashBoardPage}=require('./DashBoardPage');
const { CheckoutProductPage } = require('./CheckoutProductPage');
const{OrderHistoryPage}=require('./OrderHistoryPage');

class POManager{


constructor(page)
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