describe ("Web view", ()=>{
    const navigation = require ('../../resources/android/pages/webview/action.js')

    it("TC 001 | Navigate to Webview Page", async function(){

        
        await navigation.accessWebView();
    }),

    it("TC 002 | Check all content is loaded" , async function () {

        const assertion = require('../../resources/android/pages/webview/assert.js')
        
     
        const {page_title, siteButton} = await navigation.checkContent();

        expect(page_title).toHaveText(assertion.pageTitleText)
        expect(siteButton).toHaveText(assertion.siteButton)

       

        
        
    }),

    it("TC 003, Fill the URL and navigate", async function () {

       const navigation = require ('../../resources/android/pages/webview/action.js')
       const response = await navigation.fillURL();
       driver.pause(3000);

       expect(response).toBeExisting();

        
    })

    
    

    })