
// const { sideMenu } = require('../mainpage/selector.js');

module.exports = {

    accesslogin_page: async function () {

  const selector = {
        mainmenu : require('../mainpage/selector.js'),
        sideMenu : require ('../sidemenu/selector.js'),
        login: require('./selector.js')
    };

        await selector.mainmenu.sideMenu.waitForExist({ timeout: 10000 });
        await selector.mainmenu.sideMenu.click();
        
        await selector.sideMenu.login.waitForExist({ timeout: 10000 });
        await selector.sideMenu.login.click();


        
    },
    checkContent:async function () {

    const selector = {
         mainmenu : require('../mainpage/selector.js'),
         sideMenu : require ('../sidemenu/selector.js'),
         login: require('./selector.js')
    };
        await selector.login.pageTitel.waitForExist ({ timeout : 10000});
        await selector.login.loginButton.waitForExist({ timeout: 10000});
        await selector.login.usernameInputField.waitForExist({ timeout: 10000 });
        await selector.login.passwordInputField.waitForExist({ timeout: 10000 });

        const pageTitel = await selector.login.pageTitel.getText();
        const loginButton = await selector.login.loginButton.getText();

        
        
        return {
            pageTitel, loginButton
        };

    
},

fillUsername: async function (username){
    const selector = {
         mainmenu : require('../mainpage/selector.js'),
         sideMenu : require ('../sidemenu/selector.js'),
         login: require('./selector.js')
    };
    await selector.login.usernameInputField.waitForExist({timeout : 10000});
    await selector.login.usernameInputField.clearValue();
    await selector.login.usernameInputField.addValue(username);

},

fillPassword: async function (password){
    const selector = {
         mainmenu : require('../mainpage/selector.js'),
         sideMenu : require ('../sidemenu/selector.js'),
         login: require('./selector.js')
    };
    await selector.login.passwordInputField.waitForExist({timeout : 10000});
    await selector.login.passwordInputField.clearValue();
    await selector.login.passwordInputField.addValue(password);

},

clickLogin : async function (){
    const selector = {
         mainmenu : require('../mainpage/selector.js'),
         sideMenu : require ('../sidemenu/selector.js'),
         login: require('./selector.js')
    };

    await selector.login.loginButton.waitForExist({timeout : 10000})
    await selector.login.loginButton.click();
}



};