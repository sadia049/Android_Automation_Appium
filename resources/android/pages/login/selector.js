
class Login{

    get pageTitel(){return $('//android.view.ViewGroup[@content-desc="container header"]/android.widget.TextView');}

    get usernameInputField () {return $('~Username input field');}
    
    get passwordInputField(){ return $('~Password input field');}
    
    get loginButton() {return $('~Login button');}

   
    }

 module.exports = new Login();