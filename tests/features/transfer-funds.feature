Feature: Fund Transfer

  Scenario: Transfer funds between accounts
    Given user is logged in to ParaBank
    When user clicks on Transfer Funds
    And user enters transfer amount
    And user submits the transfer
    Then transfer should be completed successfully