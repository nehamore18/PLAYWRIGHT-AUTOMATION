const Exceljs=require('exceljs');
const{test,expect}=require('@playwright/test');
async function writeExceltest(searchText,replacedText,Change,filePath)
{
   
const workbook=new Exceljs.Workbook();
await workbook.xlsx.readFile(filePath);
const worksheet=workbook.getWorksheet('Sheet1');
const output=await readExcel(worksheet,searchText);
const cell=worksheet.getCell(output.row,output.column+Change.colChange);
cell.value=replacedText;
await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet,searchText)
{
    let output={row:1,column:1}; 
    worksheet.eachRow((row,rowNumber)=>
{
    row.eachCell((cell,colNumber)=>
    {
        if(cell.value === searchText)
        {
             output.row=rowNumber;
             output.column=colNumber;

        }
    })

   
})
 return output;
}



test('Upload downlaod excel test',async({page})=>
{
 const textSearch = 'Mango';
  const updateValue = '350';
await page.goto("https://rahulshettyacademy.com/upload-download-test/");
const downloadPromise=page.waitForEvent('download');
await page.getByRole('button',{name:'Download'}).click();
await downloadPromise;
writeExceltest("Mango",350,{rowChange:0,colChange:2},'C:\\Users\\neham\\Downloads\\download.xlsx');
await page.locator("#fileinput").click();
await page.locator("#fileinput").setInputFiles('C:\\Users\\neham\\Downloads\\download.xlsx');
const textlocator = page.getByText(textSearch);
const desiredRow = await page.getByRole('row').filter({has :textlocator });
await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);

});
