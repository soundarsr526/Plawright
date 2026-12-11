import { expect, test } from "../Pages/RegisterPage";

test.describe("Account Registration and Authentication", () => {
  test("register and submit empty fields", async ({ page, Registerpage }) => {

    await Registerpage.Email.fill("");
    await Registerpage.Password.fill("");
    await Registerpage.ConfirmPassword.fill("");
    await Registerpage.Register.click();

    await expect(page.getByText("Enter a valid email")).toBeVisible();
    await expect(page.getByText("Password does not meet the requirements below")).toBeVisible();
    await expect(page).toHaveURL(/\/register$/);
    await page.waitForTimeout(5000);
 });

 test("rejects invalid registration detail", async ({ page, Registerpage }) => {
  

    const invalidPasswords = ["Ab1!", "password1!", "Password!", "Password1"];
    for (const invalidPassword of invalidPasswords) {
      await Registerpage.Email.fill("");
      await Registerpage.Password.fill(invalidPassword);
      await Registerpage.ConfirmPassword.fill(invalidPassword);
      await Registerpage.Register.click();
      await expect(page.getByText("Password does not meet the requirements below")).toBeVisible();
      await expect(page).toHaveURL(/\/register$/);
       await page.waitForTimeout(5000);
    }

  });


   test("Already registered", async ({ page, Registerpage }) => {
  
    await Registerpage.Email.fill("Soundarsr526@gmail.com");
    await Registerpage.Password.fill("Soundarsr526@");
    await Registerpage.ConfirmPassword.fill("Soundarsr526@");
    await Registerpage.Register.click();

    await expect(page.getByText("Email already registered")).toBeVisible();
    await expect(page).toHaveURL(/\/register$/);
    await page.waitForTimeout(5000);
  });

  test("Passwonds not matched", async ({ page, Registerpage }) => {

  
    await Registerpage.Email.fill("Soundarsr526@gmail.com");
    await Registerpage.Password.fill("Soundarsr526@");
    await Registerpage.ConfirmPassword.fill("soundarsr526@");
    await Registerpage.Register.click();

    await expect(page.getByText("Passwords do not match")).toBeVisible();
    await expect(page).toHaveURL(/\/register$/);
    await page.waitForTimeout(5000);
 });

});
