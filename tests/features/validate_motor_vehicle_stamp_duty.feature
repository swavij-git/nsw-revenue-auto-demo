  Feature: Check motor vehicle stamp duty
    As a visitor to the Service NSW website
    I want to check online motor vehicle stamp duty calculations
    So that I can understand the payable duty associated with vehicle purchases

  Scenario Outline: Validate the calculation of stamp duty for a motor vehicle in New South Wales with different prices
    Given I navigate to the "Check motor vehicle stamp duty" page on Service NSW
    When I click on "Check online" button
    Then I should be navigated to "Motor vehicle registration duty calculator" page  
    When I select Yes for Is this registration for a passenger vehicle?
    And I enter the "<amount>" of the vehicle
    And I click on "Calculate" button
    Then I should see the correct calculated stamp duty for "<amount>"

    Examples:
      | amount  |
      | 44998   |
      | 45000   |
      | 44999   |                      


