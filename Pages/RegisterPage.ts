import { expect,test as base } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

export class RegisterPage {
   readonly Email: Locator;
   readonly Password: Locator;
   readonly ConfirmPassword: Locator;
   readonly Register : Locator;

constructor (page:Page) {
    this.Email = page.getByTestId("register-email");
    this.Password = page.getByPlaceholder("Min 8 chars, uppercase, number & symbol");
    this.ConfirmPassword = page.getByPlaceholder("Repeat your password");
    this.Register = page.getByRole("button", { name: "Create Account" });
  }

}
 type RegisterFixtures={
  Registerpage: RegisterPage;
};

const test= base.extend<RegisterFixtures> ({
  Registerpage: async ({ page }, use) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/register");
    await use(new RegisterPage(page));
  },
});

export { expect, test };

