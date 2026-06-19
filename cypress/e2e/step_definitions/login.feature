Feature: Login na pagina  

Scenario: Login
Given Estou na página 
When insiro e-mail e senha
Then o login com sucesso



Scenario: Login Falhou
Given Estou na página 
When insiro e-mail e senha incorreta 
Then deve apresentar mensagem de erro 'Your email or password is incorrect!'



Scenario: Página de produtos
Given Estou na página 
When digito e-mail e senha  
Then o login com sucesso
And clico no icone de produto
And devo visualizar a mensagem Especial offer
And digito campo pesquisar a palavra blue
And clcio em adicionar no carrinho 
And clico no carrinho
And clico no botão checkout

