const{test,expect}=require('@playwright/test');
const BASE_URL="https://eventhub.rahulshettyacademy.com";

const userName="moreneha1891@gmail.com";
const password="Harshada@123";


async function login(page){

 await page.goto(`${BASE_URL}/login`);
await page.getByPlaceholder("you@email.com").fill(userName);
await page.getByLabel("Password").fill(password);
await page.locator("#login-btn").click();
await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();

}

test('Event Creation process flow',async({page})=>
{ 
    // Step 1 - Navigate to /login
    await login(page);

   // Step 2 — Create a new event
   // - Navigate to /admin/events

   await page.goto(`${BASE_URL}/admin/events`);
   const eventTitle=`Test Event ${Date.now()}`;
   await page.locator("#event-title-input").fill(eventTitle);
   await page.locator("#admin-event-form textarea").fill("This is a test event cretaed by me");
   await page.getByLabel("City").fill("Pune");
   await page.getByLabel("Venue").fill("Kothrud");
   await page.getByLabel("Event Date & Time").fill("2027-11-07T11:30");
   await page.getByLabel("Price ($)").fill("100");
   await page.getByLabel("Total Seats").fill("50");
   await page.locator("#add-event-btn").click();
   await expect(page.getByText("Event created!")).toBeVisible();


  // Step 3 — Find the event card and capture seats
   
   await page.goto(`${BASE_URL}/events`);
     const eventCards = page.getByTestId('event-card');
  await expect(eventCards.first()).toBeVisible();
 
  // Scan all visible event cards for the one matching our created title
  const targetCard = eventCards.filter({ hasText: eventTitle }).first();
  await expect(targetCard).toBeVisible();
 
  // Capture seat count before booking
  const seatsBeforeBooking = parseInt(await targetCard.getByText('seat').first().innerText());
  console.log(`Seats before booking: ${seatsBeforeBooking}`);

//Step 4 — Start booking
  const matchedCard=await targetCard.getByTestId("book-now-btn").click();



//Step 5 — Fill booking form

//- Assert: element with id #ticket-count has text 1 (default quantity)

await expect(page.locator("#ticket-count")).toContainText("1");

//- Fill Full Name (locate by label Full Name)
await page.getByLabel("Full Name").fill("Neha More");

//- Fill Email (locate by id #customer-email)
await page.locator("#customer-email").fill(userName);

//- Fill Phone (locate by placeholder +91 98765 43210)
await page.getByPlaceholder("+91 98765 43210").fill("9975639332");

//- Click the confirm button (locate by CSS class .confirm-booking-btn)*/
await page.locator(".confirm-booking-btn").click();

//Step 6 — Verify booking confirmation

//- Locate the booking reference element (locate by CSS class .booking-ref, take .first())
//- Assert it is visible

// Read its inner text, trim it — store as bookingRef

const BookingRefEle=await (page.locator(".booking-ref").first());
const BookingRef=await expect(BookingRefEle).toBeVisible();
const actualBookingRef=(await BookingRefEle.innerText()).trim();
console.log(actualBookingRef);

//Step 7 — Verify in My Bookings

//- Click the link View My Bookings
await page.getByText("View My Bookings").click();

//- Assert: URL is BASE_URL/bookings
await expect(page.goto(`${BASE_URL}/bookings`));

//- Get all booking cards (locate by id #booking-card)
const bookingCards=await page.locator("#booking-card");

//- Assert the first booking card is visible
await expect(bookingCards.first()).toBeVisible();

//- Filter booking cards for the one that contains an element with class .booking-ref matching your bookingRef text

const actualCard=await bookingCards.filter({hasText:actualBookingRef}).first();
//- Assert that matched card is visible
await expect(actualCard).toBeVisible();

//- Assert that matched card contains your eventTitle text
await expect(actualCard).toContainText(eventTitle);

 // ── Step 7: Verify seat count reduced on Events page ─────────────────────
  await page.goto(`${BASE_URL}/events`);
  await expect(eventCards.first()).toBeVisible();
 
  // Find the same event by title
  const updatedCard       = eventCards.filter({ hasText: eventTitle }).first();
  await expect(updatedCard).toBeVisible();
 
  const seatsAfterBooking = parseInt(await updatedCard.getByText('seat').first().innerText());
  console.log(`Seats after booking: ${seatsAfterBooking}`);
 
  // Booked 1 ticket — count must drop by exactly 1
  expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
});








