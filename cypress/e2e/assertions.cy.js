describe("assertions demo",()=>{
    it("Implicit assertions",()=>{
       cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
       //should   and 

       //cy.url().should('include','orangehrmlive.com') 
       //cy.url().should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
       //cy.url().should('contain','orangehrmlive.com')

 //cy.url().should('include','orangehrmlive.com') 
      // .should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
       //.should('contain','orangehrmlive.com')

       cy.url().should('include','orangehrmlive.com') 
       .and('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
       .and('contain','orangehrmlive.com')
       .and('not.contain','orive.com')


       cy.title().should('include',"OrangeHRM")
       .and('eq',"OrangeHRM")
       .and('contain',"HRM")

       //cy.get("//a").should('have.length','5')
       cy.get(":nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input").should('have.value','Admin')






    })
})