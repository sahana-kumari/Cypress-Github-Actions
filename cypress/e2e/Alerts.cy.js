//mostly cypress will handle alerts automatically, sometimes we need to handle 
//by triggering Events we can handle alerts

//3 types of alerts:simple, confirm, prompt, authenticated alerts
describe('alerts',()=>{

it.skip('JS alert', ()=>{
    cy.visit("https://testpages.herokuapp.com/styled/alerts/alert-test.html")
    cy.get("#alertexamples").click();
    cy.on('window:alert',(t)=>{
        expect(t).to.contains('I am a JS Alert');
//closing alert automatically take care by cypress


    })

})
//confirmatio alert(popup with cancel, ok)
//default ok button will get selected and close
it('confirm alert', ()=>{
    cy.visit("https://testpages.herokuapp.com/styled/alerts/alert-test.html")
    cy.get("#alertexamples").click();
    cy.on('window:confirm',(t)=>{
        expect(t).to.contains('I am a Confirm alert');
        
})
cy.on('window:confirm',()=> false); //cypress closes alert wondow using cancel button

})
})