import {test,expect} from "@playwright/test";

test("generates a pitch, copies it, and marks outreach sent", async({page})=>{
  await page.goto("/");
  await page.getByRole("button",{name:/Generate pitch pack/}).click();
  await expect(page.getByText("Strong local fit")).toBeVisible();
  await expect(page.getByText("Ask for $500")).toBeVisible();
  await page.getByRole("button",{name:"Copy pitch"}).click();
  await expect(page.getByRole("button",{name:/Copied/})).toBeVisible();
  await page.getByRole("button",{name:"Mark outreach sent"}).click();
  await expect(page.getByRole("button",{name:/Marked sent/})).toBeVisible();
});

test("validates evidence and contains mobile overflow", async({page,isMobile})=>{
  await page.goto("/");
  await page.getByLabel("Proof point").fill("short");
  await page.getByRole("button",{name:/Generate pitch pack/}).click();
  await expect(page.locator(".error")).toContainText("specific proof point");
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
  expect(overflow).toBeFalsy();
  if(isMobile) await expect(page.getByRole("heading",{name:/Turn your proof/})).toBeVisible();
});
