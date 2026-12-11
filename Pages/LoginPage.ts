import { expect,test as base } from "@playwright/test";
import type { Locator,Page } from "@playwright/test";

export class LoginPage { 
   readonly Email: Locator;
   readonly Password: Locator;
   readonly Signin: Locator;

   constructor(page: Page) {
    this.Email = page.getByPlaceholder("you@email.com");
    this.Password = page.locator("#password");
    this.Signin = page.getByRole("button", {name: 'Sign In'});
   }
}
type Loginfixtures = {
    Loginpage: LoginPage;
};

const test = base.extend<Loginfixtures> ({
Loginpage : async ({page}, use) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await use(new LoginPage (page));
}
});
export{expect,test};