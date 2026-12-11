import { expect, test } from  "../Pages/LoginPage"

test("valid login", async ({ page,Loginpage }) => {
  await Loginpage.Email.fill("soundarsr526@gmail.com");
  await Loginpage.Password.fill("Soundarsr526@");
  await Loginpage.Signin.click();
  await expect(page).toHaveURL(/\/$/);
  await page.waitForTimeout(5000);
  
});

test("empty login", async ({ page,Loginpage }) => {
  await Loginpage.Email.fill("");
  await Loginpage.Password.fill("");
  await Loginpage.Signin.click();
  await expect(page.getByText("Enter a valid email")).toBeVisible();
  await expect(page.getByText("Password must be at least 6 characters")).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
  await page.waitForTimeout(5000);

});

test("Wrong password", async ({ page, Loginpage }) => {
const passw = ["jehfkjhe", "dhdu", "42526", "b2h2h2h@@"]
for(const pass of passw){
  await Loginpage.Email.fill("Soundarsr526@gmail.com");
  await Loginpage.Password.fill(pass);
  await Loginpage.Signin.click();
  await expect(page).toHaveURL(/\/login/);
  await page.waitForTimeout(5000);
 
}
});

test("Wrong Email", async ({ page, Loginpage }) => {
const Ids = ["soundar", "dhinesh@gmail.com", "Divakar", "Seeni@@"]
for(const Id of Ids){
  await Loginpage.Email.fill(Id);
  await Loginpage.Password.fill("Soundarsr526");
  await Loginpage.Signin.click();
  await expect(page).toHaveURL(/\/login/);
  await page.waitForTimeout(5000);
 
}
});


test("valid login and logout", async ({ page,Loginpage }) => {
  await Loginpage.Email.fill("soundarsr526@gmail.com");
  await Loginpage.Password.fill("Soundarsr526@");
  await Loginpage.Signin.click();
  await expect(page).toHaveURL(/\/$/);
  await page.locator("#nav-bookings").click();
  await page.waitForTimeout(5000);
  await page.getByTestId("logout-btn").click();
  await page.waitForTimeout(2000);
});

