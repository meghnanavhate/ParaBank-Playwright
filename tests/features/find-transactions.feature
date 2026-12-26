Feature: Find Transactions

  Scenario: Search transaction by amount

    Given user is on the ParaBank login page
    When user enters valid username and password
    And user clicks on the login button

    And user has at least two accounts for transaction search

    When user clicks on Transfer Funds
    And user enters transfer amount
    And user submits the transfer
    Then transfer should be completed successfully

    When user opens Find Transactions page
    And user searches for a transaction by amount
    Then transaction search results should be displayed