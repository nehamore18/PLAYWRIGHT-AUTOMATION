const {test,expect}= require('@playwright/test'); 
const {POManager}=require('../pageObjects/POManager');
//json->string0>js object
const dataset=JSON.parse(JSON.stringify(require("../utlis/testdata.json")));

for(const data of dataset)
{
test(`@Web client playwright test for ${data.productName}`,async({page})=>
{

    const poManager=new POManager(page);
    const loginpage =poManager.getLoginPage();
    await loginpage.goTo();
    await loginpage.validLogin(data.email,data.password);
   // console.log(await cardTitles.first().textContent());
    const dashboardPage=poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateCartPage();
    const checkoutPage=poManager.getcheckoutPage();
    await checkoutPage.VerifyProductDisplay(data.productName);
    await checkoutPage.CheckoutProduct();
    await checkoutPage.validateUserCountry("ind","India");
    await checkoutPage.validateuseremail(data.email);
    await checkoutPage.navigatePlaceOrderPage();
    const orderhistory=poManager.getOrderHistoryPage();
    const orderId= await orderhistory.verifyOrder();
    console.log(orderId);
    await orderhistory.navigateToOrderHistoryPage();
    await orderhistory.verifyOrderDetails(orderId);
})
};

