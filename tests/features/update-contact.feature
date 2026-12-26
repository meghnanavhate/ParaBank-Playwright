
Feature: Update Contact Information

  Scenario: Update customer contact information

    Given user is on the ParaBank login page
    When user enters valid username and password
    And user clicks on the login button
    When user opens Update Contact Info page
    And user updates contact information
    And user saves contact information
    Then contact information should be updated successfully
