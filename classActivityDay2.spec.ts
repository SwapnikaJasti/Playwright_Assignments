import{test} from "@playwright/test"

test('launch salesforce application',async ({page} ) => {
await page.goto('https://login.salesforce.com/?login=1')

await page.locator('input[id="username"]').fill(`dilipkumar.rajendran@testleaf.com`)

await page.locator('.button r4 wide primary').click()

await page.locator('#password').fill(`TestLeaf@2026`)

}) 