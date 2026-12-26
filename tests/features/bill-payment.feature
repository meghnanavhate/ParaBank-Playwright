Feature: Bill Payment

  Scenario: User pays a bill successfully
    Given user is logged in to ParaBank
    When user clicks on Bill Pay
    And user enters payee details
    And user submits the bill payment
    Then bill payment should be completed successfully
