const { checkContent } = require('../login/actions.js');

module.exports ={

     accessWebView: async function () {

     const navigation = {
               
     'mainmenu' : require('../mainpage/selector.js'),
     'sidemenu' : require ('../sidemenu/selector.js')
      

      }

     await navigation.mainmenu.sideMenu.waitForExist({ timeout: 10000 });
     await navigation.mainmenu.sideMenu.click();

     await navigation.sidemenu.webView.waitForExist({ timeout: 10000 });
     await navigation.sidemenu.webView.click();
        
  
     
        
     },

     checkContent: async function () {
       
      const navigation = require('./selector.js')
      navigation.pageTitle.waitForDisplayed({timeout : 3000})
      navigation.site_button_text.waitForDisplayed({timeout : 3000})

      navigation.appLogo.waitForDisplayed({timeout : 3000})

      page_title = navigation.pageTitle.getText()
      siteButton = navigation.site_button_text.getText()

      return {page_title, siteButton}


     },

     fillURL : async function () {

     const navigation = require('./selector.js')
     await navigation.urlInput.waitForDisplayed({timeout : 3000})
     await navigation.site_button.waitForDisplayed({timeout : 3000})

     await navigation.urlInput.addValue('https://www.google.com')
     await navigation.site_button.click();

     const response = await navigation.webViewScreen.waitForDisplayed({timeout : 3000})

     return response;
          
     }
}