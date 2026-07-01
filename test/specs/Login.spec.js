
describe('Access Login Page', function(){

    it(' TC-001 , access login page', async function () {

    const { loginButton } = require('../../resources/android/pages/login/selector.js');

    const login = {
	action: require('../../resources/android/pages/login/actions.js'),
	assert: require('../../resources/android/pages/login/assert.js')
    };

    await driver.pause(5000)
    
    //navigate to login page using accesslogin function

    await login.action.accesslogin_page();


    //Get the content of Pagetitel , login button text from CheckContent function
    const { pageTitel, loginbutton } = await login.action.checkContent();
    

    //Crosscheck the Pagetitle and login button value using assertion

    expect(pageTitel).toHaveText(login.assert.pageTitleText)
    expect(loginbutton).toHaveText(login.assert.loginButton)
    
})
    

it('TC-002  success login', async function () {

    const login = {
	action: require('../../resources/android/pages/login/actions.js'),
    }

  const random = Math.random().toString(36).substring(2, 8);
  const username = `${random}@example.com`;

       
        await login.action.fillUsername(username);
        await login.action.fillPassword('10203040');
        await login.action.clickLogin();
        
    } )

  
})