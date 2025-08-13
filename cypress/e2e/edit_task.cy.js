describe('Edição de task', () => {
  it('Deve estar disponivel ao click e possibilitar a troca de nome da task', () => {
      cy.visit('https://kanban-dusky-five.vercel.app/')

      cy.get('div.sc-gKXOVf.iRhPWi').first().should('be.visible')

      cy.get('div.sc-gKXOVf.iRhPWi').first().click()

      cy.contains('p').parent('div.custom-input').click()

      // Teste de cancelar alteração
      cy.get('div.sc-dkzDqf.zzQcT.custom-input-edit-footer').find('svg').click()

      cy.contains('p').parent('div.custom-input').click()

      cy.get('form.sc-bczRLJ.ddmxoM').find('input').type('Novo nome task')

      cy.get('div.sc-dkzDqf.zzQcT.custom-input-edit-footer').find('button').click()

  })

    it('Deve possibilitar a adição de uma nova tag', () => {
        cy.visit('https://kanban-dusky-five.vercel.app/')

        cy.get('div.sc-gKXOVf.iRhPWi').first().should('be.visible')

        cy.get('div.sc-gKXOVf.iRhPWi').first().click()

        cy.get('ul').find('li').first().click()

        cy.contains('p','Adicionar nova Tag').click()

        cy.get('form.sc-bczRLJ.ddmxoM').find('input').type('Tag teste')

        cy.get('div.sc-dkzDqf.zzQcT.custom-input-edit-footer').find('button').click()

        // Forma de fechar após adicionar uma tag
        cy.get('div.board-cards.custom-scroll').first().click()


    });
})