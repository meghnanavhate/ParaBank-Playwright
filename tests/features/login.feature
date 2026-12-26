Feature: ParaBank Login and Account Overview

  Scenario: Login with valid credentials

    Given user is on the ParaBank login page
    When user enters valid username and password
    And user clicks on the login button
    Then user should see the Accounts Overview page
    And user should see the account details
