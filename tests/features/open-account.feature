

Feature: Open New Account

  Scenario: User opens a Savings account
    Given user is logged in to ParaBank
    When user clicks on Open New Account
    And user selects Savings account
    And user submits the new account request
    Then new account should be created successfully
