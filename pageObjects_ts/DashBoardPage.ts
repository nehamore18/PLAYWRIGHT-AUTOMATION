import{expect,Page,Locator} from'@playwright/test';
export class DashBoardPage{
  cardTitles:Locator;
  products:Locator;
  CartBtn:Locator;


    constructor(page:Page)
    {   
      this.cardTitles=page.locator(".card-body h5");
      this.products=page.locator(".card-body");
      this.CartBtn=page.locator("button[routerlink*='cart']");
    }


  async searchProductAddCart(productName:string)
    {
    
    const allCardTitles=await this.cardTitles.allTextContents();
    console.log(allCardTitles);
    const count=await this.products.count();
    for(let i=0;i<count;i++)
    {
        if(await this.products.nth(i).locator("b").textContent()==productName)
        {
            await this.products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    }

   async navigateCartPage()
    {
      await this.CartBtn.click();
    }
};
module.exports={DashBoardPage};