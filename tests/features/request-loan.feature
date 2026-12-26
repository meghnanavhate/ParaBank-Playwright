

Feature: Request Loan

  Scenario: User submits a loan request
    Given user is logged in to ParaBank
    When user opens Request Loan page
    And user enters loan details
    And user submits the loan request
    Then loan request result should be displayed
