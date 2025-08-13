describe('Exclusão de Tarefas', () => {
    var texto;
  it('Deve verificar a disposição do botão e realizar a exclusão da atividade', () => {
      cy.visit('https://kanban-dusky-five.vercel.app/');

      cy.get('.iRhPWi').first().find('p')
          .then(($item) => {
              cy.log($item.text())
           texto = $item.text()
              cy.log(texto)
      });

      cy.get('.iRhPWi .trash').first().click({force: true});

      cy.get(texto).should('not.exist');
  })
})