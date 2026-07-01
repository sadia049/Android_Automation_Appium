describe('VoIP App Launch Test', () => {

    it('should launch the VoIP app successfully', async () => {

        // Small wait to ensure app is fully loaded
        await driver.pause(3000)

        // Get current app package to confirm launch
        // const currentPackage = await driver.getCurrentPackage()
        // console.log('Current App Package:', currentPackage)

        // // Simple validation
        // expect(currentPackage).toContain('com.brotecs.skylar')
    })

})
