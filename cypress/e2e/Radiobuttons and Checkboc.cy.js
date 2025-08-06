
describe("check UI elements",()=>{
   /* it("Radio buttons",()=>{
cy.visit("https://testautomationpractice.blogspot.com/")
//visibility of radio buttons
cy.get("#male").should('be.visible')
cy.get("#female").should('be.visible')

//selecting Radio buttons
cy.get("#male").check().should('be.checked')
cy.get("#female").should('not.be.checked')
*/

 it("checkboxes",()=>{
cy.visit("https://testautomationpractice.blogspot.com/")
//visibility of check boxes
cy.get("#sunday").should('be.visible')

//selecting single checkboxes
cy.get("#sunday").check().should('be.checked')

//unselecting checkbox
cy.get("#sunday").uncheck().should('not.be.checked')


//selecting all check boxes
cy.get("input.form-check-input[type='checkbox']").check().should('be.checked')

//select only first checkbox 

cy.get("input.form-check-input[type='checkbox']").first().check().should('be.checked')
cy.get("input.form-check-input[type='checkbox']").last().check().should('be.checked')


    })
})
