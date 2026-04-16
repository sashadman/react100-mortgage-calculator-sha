# Mortgage Calculator Wireframe

## Page Layout

- Page title: Mortgage Calculator
- Loan balance field
- Interest rate field
- Loan term dropdown
- Calculate button
- Output area

## Screen Layout

- App
  - Hero image
  - Heading
  - Loan Balance label and input
  - Interest Rate label and input
  - Loan Term label and select
  - Calculate button
  - Output section

## Component Tree

- App
  - Hero image section
  - Mortgage form section
  - Output section

## State Lives In

- App
  - balance
  - rate
  - term
  - output

## Event Flow

- User types into the balance input
- User types into the interest rate input
- User selects the loan term
- State updates on each change
- User clicks Calculate
- The calculate function runs
- The output updates with the monthly payment
