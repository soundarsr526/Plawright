import { expect, test } from "../Pages/LoginPage";

test("Order one event and Cancel", async ({ page, Loginpage }) => {
  await Loginpage.Email.fill("soundarsr526@gmail.com");
  await Loginpage.Password.fill("Soundarsr526@");
  await Loginpage.Signin.click();
  await expect(page).toHaveURL(/\/$/);

  await page.getByTestId("nav-events").click();
  await expect(page).toHaveURL(/\/events/);

  const titles = page.getByTestId("event-card");
  await expect(titles.first()).toBeVisible();
  console.log(await titles.getByRole("heading").allTextContents());

  await titles.filter({hasText: "Hollywood Monsoon Night — Los Angeles" }).getByRole("link", {name: "Book Now"}).click();

  await page.getByPlaceholder("Your full name").fill("Soundarrajan");
  await page.locator("#customer-email").fill("soundarsr526@gmail.com");
  await page.getByPlaceholder("+91 98765 43210").fill("9080034954");
  await page.getByText("Confirm Booking").click();
  const ordered = page.getByText("Booking Confirmed! 🎉");
  console.log(ordered);

  await page.getByRole("button", { name: "View My Bookings" }).click();
  await page.getByRole("button", { name: "View Details" }).first().click();
  await expect(page).toHaveURL(/\/bookings/);

  const bookingid = page.getByText("Booking ID").locator("+span");
  await expect(bookingid).toHaveText(/^#\d+$/);
  console.log(await bookingid.innerText());

  await page.getByRole("button", { name: "Cancel Booking" }).click();
  await page.getByRole("button", { name: "Yes, cancel it" }).click();

  const cancelled = page.getByText("Booking cancelled successfully");
  await expect(cancelled).toBeVisible();
  console.log(await cancelled.allInnerTexts());
  await expect(page).toHaveURL(/\/bookings/);
  
  await page.getByText("Home").click();
  await expect(page).toHaveURL(/\/$/);



  await page.waitForTimeout(2000);
 

});