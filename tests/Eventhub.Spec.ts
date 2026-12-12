import { expect, test } from "../Pages/LoginPage";

test("print all event titles", async ({ page, Loginpage }) => {
  await Loginpage.Email.fill("soundarsr526@gmail.com");
  await Loginpage.Password.fill("Soundarsr526@");
  await Loginpage.Signin.click();

  await expect(page).not.toHaveURL(/login/i);

const eventTitles = page
  .getByTestId('event-card')
  .getByRole('heading', { level: 3 });

// await expect(eventTitles.first()).toBeVisible();

const titles = await eventTitles.allTextContents();
for (const title of titles) {
  console.log(title);
}
});