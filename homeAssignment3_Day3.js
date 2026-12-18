// Assignment Requirements:  

// Create two functions : launchBrowser, runTests where, 
//     a) launchBrowser need to take input as browserName (string) and do not return any 
//         - use if-else (chrome or otherwise) 
//         - Print the value 
//     b) runTests need to take input as testType (string) and do not return any  
//         - use switch case (smoke, sanity, regression, default (smoke)) 
//         - Print the values 
// Call that function from the javascript 


function launchBrowser(browserName)
{
    if(browserName=="chrome")
        console.log(`Browser Name is ---> ${browserName}`);

    else if(browserName=="firefox")
        console.log(`Browser Name is ---> ${browserName}`);
        
    else
        console.log(`Browser Name is ---> "Others"`);      
}

launchBrowser("One");


function runTests(testType)
{
    switch(testType)
    {
        case "smoke" : console.log(`Test type is ${testType}`);
        break;
        case "sanity" : console.log(`Test type is ${testType}`);
        break;
        case "regression" : console.log(`Test type is ${testType}`);
        break;
        default : console.log("Smoke Testing in Default");  
    }
}

runTests("test")