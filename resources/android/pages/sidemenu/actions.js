module.exports={

    checkContent: async function () {

const { checkContent } = require("../login/actions");
const { sideMenu } = require("../mainpage/selector");

const selector = {
    sideMenu : require('./selector.js')
}

        await selector.sideMenu.login.waitForExist({timeout:10000})
        
    }
}