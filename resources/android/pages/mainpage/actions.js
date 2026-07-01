
module.exports ={

    checkContent: async function () {

       // const { checkContent } = require('../login/actions.js');
        const selector =  require ('./selector.js');

        await selector.sideMenu.waitForExist({ timeout: 10000 });
        await selector.appLogo.waitForExist({ timeout: 10000 });
        await selector.ScrollView.waitForExist({ timeout: 10000 });

        const title =  await selector.Title.waitForExist({ timeout: 10000 });
        return title;

    },

    scrollView: async function () {

    //   await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollForward()`);
      const selector =  require ('./selector.js');

      await selector.lastElement.waitForDisplayed({timeout: 3000});
      const targetElement = await selector.lastElement;
      await targetElement.scrollIntoView();
      await targetElement.click();
      await driver.pause(1000);



    },
    
    addToCart : async function () {
        
        const selector =  require ('./selector.js');

        await selector.cartButton.waitForDisplayed({timeout: 3000})
        await selector.cartButton.click();
        
        
    }





}