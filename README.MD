# Ecommerce

## Automação do ecommerce 'automationexercise'

## Tecnologia utilizadas.
    1.  cypress 15.17.0
    2.  cypress-cucumber-preprocessor 4.3.1
    3.  node v20.18.0

## Instrução de instalação
1.   npm init -y
2.   npm install cypress-cucumber-preprocessor

## Alteraçõs
1.  Em package.json incluir a informa 

    "cypress-cucumber-preprocessor":{
      "nonGlobalStepDefinitions": true,
      "stepDefinitions": "cypress/e2e/step_definitions"
     } 

1.  importar const cucumber = require ('cypress-cucumber-preprocessor').default

1.  incluir specPattern:"cypress/e2e/step_definitions/*.feature"

1. setupNodeEvents incluir on('file:preprocessor', cucumber())

2.  Na paste e2e criar a pasta step_definitions.

3.  na pasta step_definitions criar a pasta login e arquivo login.feature


## Instrução de uso 
    
```bash
 npm init -y 
 ``` 

```bash
 npm install cypress-cucumber-preprocessor
 ``` 


## PORSSíVEIS PROBLEMAS
Problemas de execução no Cypress, caso o valor apresente como 'false' pode alterar para 'true' 
Exemplo:
            Cypress.config.js
        module.exports = defineConfig
            llowCypressEnv: true