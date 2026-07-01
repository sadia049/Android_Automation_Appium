class webview{
  
    get pageTitle() {return $('//android.view.ViewGroup[@content-desc="container header"]/android.widget.TextView')}

    get urlInput() {return $('~URL input field')}

    get site_button() {return $('~Go To Site button')}
    
    get site_button_text() {return $('//android.widget.TextView[@text="Go To Site"]')}

    get appLogo() {return $('~longpress reset app')}

    get webViewScreen () { return $('//android.view.ViewGroup[@content-desc="webview screen"]')}



}

module.exports = new webview();