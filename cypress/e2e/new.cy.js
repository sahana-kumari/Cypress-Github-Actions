describe('frst test', () =>{
    
    it('test1', ()=>{
        //steps
cy.visit("https://www.flipkart.com/")
cy.title().should('eq','Flipkart')
    })

       it('test2', ()=>{
        //steps
cy.visit("https://www.flipkart.com/")
cy.title().should('eq','Flipkartabc')
    })
})