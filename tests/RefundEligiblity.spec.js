const{test,expect}=require('@playwright/test');
const BASE_URL="https://eventhub.rahulshettyacademy.com";

const userName="moreneha1891@gmail.com"
const password="Harshada@123";


async function loginAndGoToBooking(page){
    

 await page.goto(`${BASE_URL}/login`);
await page.getByPlaceholder("you@email.com").fill(userName);
await page.getByLabel("Password").fill(password);
await page.locator("#login-btn").click();
await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();

}

test('Refund process flow',async({page})=>
{ 
    await loginAndGoToBooking(page);
    await page.goto(`${BASE_URL}/events`);

    const firstEventCard=await page.getByTestId("event-card").first();
    await firstEventCard.getByTestId("book-now-btn").click();
    await page.getByLabel("Full Name").fill("Neha More");
    await page.locator("#customer-email").fill(userName);
    await page.getByPlaceholder("+91 98765 43210").fill("9975639332");
    await page.locator(".confirm-booking-btn").click();
    await page.getByText("View My Bookings").click();
    await expect(page.goto(`${BASE_URL}/bookings`));
    await page.getByText("View Details").first().click();
    await expect(page.getByText("Booking Information")).toBeVisible();
    const BookingRef=await page.locator("span.text-gray-900.font-mono").innerText();
    const Title=await page.locator("h1.text-2xl.font-bold.text-gray-900").innerText();
    expect(BookingRef.charAt(0)).toBe(Title.charAt(0));
    await page.locator("#check-refund-btn").click();
    await expect(page.locator("#refund-spinner")).toBeVisible();
    await expect(page.locator("#refund-spinner")).not.toBeVisible({timeout:6000});
    const text=await page.locator("#refund-result");
    await expect(text).toBeVisible();
    await expect(text).toContainText("Eligible for refund");
    await expect(text).toContainText("Single-ticket bookings qualify for a full refund");
});

test('refund not eligible for group ticket booking', async ({ page }) => {
  await loginAndGoToBooking(page);
 
  // Book event with 3 tickets via UI
  await page.goto(`${BASE_URL}/events`);
  await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();
 
 
  // Increase quantity to 3
  await page.locator('button:has-text("+")').click();
  await page.locator('button:has-text("+")').click();
 
  await page.getByLabel('Full Name').fill('Test User');
  await page.locator('#customer-email').fill(GMAIL_USER.email);
  await page.getByPlaceholder('+91 98765 43210').fill('9999999999');
  await page.locator('.confirm-booking-btn').click();
 
  // Navigate to booking detail
  await page.getByRole('link', { name: 'View My Bookings' }).click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page.getByRole('link', { name: 'View Details' }).first().click();
  await expect(page.getByText('Booking Information')).toBeVisible();
 
  // Validate booking ref first letter matches event name first letter
  const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  const eventTitle = await page.locator('h1').innerText();
  expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
 
  await page.locator('#check-refund-btn').click();
 
  // Spinner must appear immediately
  await expect(page.locator('#refund-spinner')).toBeVisible();
 
  // Wait for spinner to disappear after 4s
  await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });
 
  // Validate ineligible message
  const result = page.locator('#refund-result');
  await expect(result).toBeVisible();
  await expect(result).toContainText('Not eligible for refund');
  await expect(result).toContainText('Group bookings (3 tickets) are non-refundable');
});