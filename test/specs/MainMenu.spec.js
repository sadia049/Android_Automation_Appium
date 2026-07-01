describe(' Main Menu', function(){

    const selector={
             navigation : require('../../resources/android/pages/mainpage/actions.js'),
             assertion : require('../../resources/android/pages/mainpage/assert.js')

         }

    it('TC 001| Check All content is loaded', async function () {

        const page_title = await selector.navigation.checkContent();

        expect(page_title).toHaveText(selector.assertion.attribute.pageTitleText);
        
    }),

    it('TC 002| Scroll View', async function () {

          //await selector.navigation.scrollView();
        
         
         await selector.navigation.scrollView();
         driver.pause(3000)
         
        
    }),

    it('TC 003| Add to cart', async function () {

          //await selector.navigation.scrollView();
        
         await selector.navigation.addToCart();
          driver.pause(3000)
          
        
    })


})