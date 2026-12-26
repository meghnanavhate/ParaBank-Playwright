

Feature: Accounts Overview

  Scenario: Verify account numbers and balances
    Given user is logged in to ParaBank
    When user opens Accounts Overview page
    Then all accounts should be displayed
    And total account balance should be displayed
