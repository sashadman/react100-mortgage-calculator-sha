import { useState } from 'react'
import house1 from './assets/house1.jpeg'
import house2 from './assets/house2.avif'
import './App.css'

function App() {
  const [balance, setBalance] = useState('')
  const [rate, setRate] = useState('')
  const [term, setTerm] = useState('15')
  const [output, setOutput] = useState('')

  function calculate(balance, rate, term) {
    const monthlyRate = Number(rate) / 100 / 12
    const numberOfPayments = Number(term) * 12

    const monthlyPayment =
      Number(balance) *
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

    setOutput(`$${monthlyPayment.toFixed(2)} is your payment`)
  }

  return (
    <>
      <div className="calculator">
        <div className="hero-image">
          <img src={house1} alt="Home banner" />
        </div>

        <h1>Mortgage Calculator</h1>

        <label>Loan Balance</label>
        <input
          data-testid="balance"
          type="number"
          placeholder="Enter Loan Amount"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />

        <label>Interest Rate</label>
        <input
          data-testid="rate"
          type="number"
          step="0.01"
          placeholder="Enter Interest Rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <label>Loan Term</label>
        <select
          data-testid="term"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        >
          <option value="15">15 years</option>
          <option value="30">30 years</option>
        </select>

        <button
          data-testid="submit"
          onClick={() => calculate(balance, rate, term)}
        >
          Calculate
        </button>

        <div id="output" data-testid="output">{output}</div>
      </div>
    </>
  )
}

export default App