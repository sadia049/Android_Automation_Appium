
class mainmenu{

      get sideMenu() { return $('~open menu');}
      get Title(){ return $('//android.view.ViewGroup[@content-desc="container header"]/android.widget.TextView')}
      get SortButton() {return $('//android.view.ViewGroup[@content-desc="sort button"]')}
      get appLogo(){return $('//android.view.ViewGroup[@content-desc="longpress reset app"]')}
      get ScrollView() {return $('//android.view.ViewGroup[@content-desc="products screen"]/android.widget.ScrollView')}
      get lastElement(){ 
            return $(`android=new UiSelector().className("android.widget.ImageView").instance(9)`)}

      get cartButton(){ return $('~Add To Cart button')}




}

module.exports = new mainmenu();