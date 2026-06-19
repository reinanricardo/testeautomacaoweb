import {Given, When, Then, And} from'cypress-cucumber-preprocessor/steps'


describe('Login na pagina', () => {

Given("Estou na página", () => {
    cy.visit("https://www.automationexercise.com/login")

})
When("insiro e-mail e senha", () => {
    cy.get('[data-qa="login-email"]').clear().type('teste2021@teste.com.br')
    cy.get('[data-qa="login-password"]').clear().type('teste')
    cy.get('[data-qa="login-button"]').click()
})

Then("o login com sucesso", () => {
    cy.get('.nav > :nth-child(10)')

}) 

})

describe('Login Falhou', () => {

Given("Estou na página", () => {
    cy.visit("https://www.automationexercise.com/login")

})
When("insiro e-mail e senha incorreta", () => {
    cy.get('[data-qa="login-email"]').clear().type('teste20211@teste.com.br')
    cy.get('[data-qa="login-password"]').clear().type('teste3')
    cy.get('[data-qa="login-button"]').click()
})

Then("deve apresentar mensagem de erro 'Your email or password is incorrect!'", () => {
    cy.get('.login-form > form > p')

}) 

})

describe('Página de produtos', () => {

    Given("Estou na página", () => {
    cy.visit("https://www.automationexercise.com/login")

})
When("digito e-mail e senha", () => {
    cy.get('[data-qa="login-email"]').clear().type('teste2021@teste.com.br')
    cy.get('[data-qa="login-password"]').clear().type('teste')
    cy.get('[data-qa="login-button"]').click()
})

Then("o login com sucesso", () => {
    cy.get('.login-form > form > p')
    
}) 
And("clico no icone de produto", () => {
    cy.get('.shop-menu > .nav > :nth-child(2) > a').click()
})

And("devo visualizar a mensagem Especial offer", () => {
    cy.get('#sale_image')

})
And("digito campo pesquisar a palavra blue", () => {
    cy.get('#search_product').clear().type('blue')
    cy.get('#submit_search').click()

})

And("clcio em adicionar no carrinho", () => {
    
    cy.get(':nth-child(3) > .product-image-wrapper > .choose > .nav > li > a').click()
    cy.get(':nth-child(5) > .btn').click()
    cy.get('.modal-title')

})

And("clico no carrinho", () => {
    cy.get('.shop-menu > .nav > :nth-child(3) > a').click()
})

And("clico no botão checkout", () => {
    cy.get('.col-sm-6 > .btn').click()
})


})