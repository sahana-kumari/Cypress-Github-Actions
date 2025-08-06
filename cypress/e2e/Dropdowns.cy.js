describe("handle dropdowns",()=>{


    it.skip("dropdown with select",()=>{
        cy.visit("https://testautomationpractice.blogspot.com/")
        cy.get("select#country").select('japan').should('have.value','japan')
    })
    
    //if it has inputbox to type and then select dropdown
        it.skip("dropdown with select",()=>{
        cy.visit("https://testautomationpractice.blogspot.com/").click()
        cy.get("select#country").type('japan').type('{enter}')
        cy.get("select#country").should('have.text',Italy)


        })


        //auto suggest dropdown

    })

        
    
