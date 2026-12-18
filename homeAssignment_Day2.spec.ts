/*
Assignment Details:  
Task:  
Your task is to launch two separate browser instances using Playwright:  
1. Load Red Bus in an Edge browser instance and verify the page title and URL.  
2. Load Flipkart in a Webkit browser instance and verify the page title and URL.  
Preconditions:  
1. Use Playwright to launch Edge and Webkit.  
2. Create two separate browser instances.  
3. Use the following URLs: o  Red Bus: https://www.redbus.in o  Flipkart: 
https://www.flipkart.com  
Requirements:  
• Red Bus (Edge): o Load the home page and print the page title and current URL.  
Flipkart (Webkit): o Load the home page and print the page title and current URL. 
*/

import {test} from '@playwright/test'
import { chromium, webkit } from 'playwright';

test('Launch Edge browser to verify page title and URL', async () => {

    //Edge browser 
    const edgeBrowser = await chromium.launch({ channel: 'msedge', headless: false })
    const edgePage = await edgeBrowser.newPage();  

    await edgePage.goto('https://www.redbus.in/');
    console.log('Red Bus Page Title:', await edgePage.title());
    console.log('Red Bus Current URL:', edgePage.url());
    await edgePage.waitForTimeout(3000);
    await edgeBrowser.close();


    //Webkit browser
    const webkitBrowser = await webkit.launch({ headless: false })
    const webkitPage = await webkitBrowser.newPage();  

    await webkitPage.goto('https://www.flipkart.com/');
    console.log('Flipkart Page Title:', await webkitPage.title());
    console.log('Flipkart Current URL:', webkitPage.url());
    await webkitPage.waitForTimeout(3000);
    await webkitBrowser.close();


})
