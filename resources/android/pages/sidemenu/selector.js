
class SideMenu {

    get login() { return $('//android.view.ViewGroup[@content-desc="menu item log in"]');}

    get webView() {return $('//android.view.ViewGroup[@content-desc="menu item webview"]')}
    // 
    
}

module.exports =  new SideMenu();

