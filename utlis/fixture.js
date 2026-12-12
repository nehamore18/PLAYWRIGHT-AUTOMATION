const base=require('@playwright/test');
const request=base.request;
const loginpayload={userEmail:"moreneha1891@gmail.com",userPassword:"Harshada@12"};
 const orderCreatepayload={orders:[{country:"cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

exports.customtest=base.test.extend(
    {
    authenicatedPage : async({browser},use)=>
    {
    const context=await browser.newContext(); 
    const page= await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator("#userEmail").fill("moreneha1891@gmail.com")
    await page.locator("#userPassword").fill("Harshada@12");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await use(page);
    //teardown code
    await context.close();
    },

    createOrder : async({},use)=>
    {
       const apiContext= await request.newContext();
          const loginResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
           {
              data:loginpayload
           })
           const loginResponseJson=await loginResponse.json();
           const token=loginResponseJson.token;
           console.log(token);
       
           
           const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
               {
                    data:orderCreatepayload,
                    headers:{
                              'Authorization':token,
                              'Content-Type':'application/json',
                           }
               })
           const orderResponseJson=await orderResponse.json();
           console.log(orderResponseJson);
           const orderId=orderResponseJson.orders[0];
           await use({token,orderId});

           await apiContext.dispose();
    },    
    testDataOrder : {

        productName:'ADIDAS ORIGINAL',
        userEmail:"moreneha1891@gmail.com",
        userPassword:"Harshada@12"

    }
    
    
    });