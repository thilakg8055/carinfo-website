"use client"

import { useState, useMemo } from "react"
import { calculateEMI } from "../utils/emiCalculator"
import "../styles/components/EMICalculator.css"

export default function EMICalculator({ principal = 1000000, modelName = "Car" }) {
  const [loanAmount, setLoanAmount] = useState(principal * 0.8)
  const [interestRate, setInterestRate] = useState(9.5)
  const [tenure, setTenure] = useState(60)
  const [downPayment, setDownPayment] = useState(principal * 0.2)

  const emi = useMemo(() => {
    return calculateEMI(loanAmount, interestRate, tenure)
  }, [loanAmount, interestRate, tenure])

  const totalAmount = emi * tenure
  const totalInterest = totalAmount - loanAmount

  const handlePrincipalChange = (e) => {
    const newPrincipal = Number.parseFloat(e.target.value) || 0
    setLoanAmount(newPrincipal * 0.8)
    setDownPayment(newPrincipal * 0.2)
  }

  return (
    <div className="emi-calculator">
      <div className="calculator-grid">
        <div className="calculator-inputs">
          <div className="form-group">
            <label>Ex-Showroom Price (₹)</label>
            <input type="number" value={principal} readOnly className="readonly" />
          </div>

          <div className="form-group">
            <label>Down Payment (₹)</label>
            <input
              type="number"
              value={Math.round(downPayment)}
              onChange={(e) => {
                const newDownPayment = Number.parseFloat(e.target.value) || 0
                setDownPayment(newDownPayment)
                setLoanAmount(principal - newDownPayment)
              }}
            />
            <small>Down Payment: {((downPayment / principal) * 100).toFixed(1)}%</small>
          </div>

          <div className="form-group">
            <label>Loan Amount (₹)</label>
            <input
              type="number"
              value={Math.round(loanAmount)}
              onChange={(e) => {
                const newLoan = Number.parseFloat(e.target.value) || 0
                setLoanAmount(newLoan)
                setDownPayment(principal - newLoan)
              }}
            />
          </div>

          <div className="form-group">
            <label>Annual Interest Rate (%)</label>
            <input
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number.parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="form-group">
            <label>Tenure (Months): {tenure}</label>
            <input
              type="range"
              min="12"
              max="84"
              step="6"
              value={tenure}
              onChange={(e) => setTenure(Number.parseInt(e.target.value))}
            />
            <small>{(tenure / 12).toFixed(1)} years</small>
          </div>
        </div>

        <div className="calculator-results card">
          <h3>EMI Breakdown</h3>
          <div className="result-item">
            <span>Monthly EMI:</span>
            <span className="result-value">₹{Math.round(emi).toLocaleString("en-IN")}</span>
          </div>
          <div className="result-item">
            <span>Total Amount:</span>
            <span className="result-value">₹{Math.round(totalAmount).toLocaleString("en-IN")}</span>
          </div>
          <div className="result-item">
            <span>Total Interest:</span>
            <span className="result-value">₹{Math.round(totalInterest).toLocaleString("en-IN")}</span>
          </div>
          <div className="result-item">
            <span>Tenure:</span>
            <span className="result-value">
              {tenure} months ({(tenure / 12).toFixed(1)} years)
            </span>
          </div>

          <button className="btn btn-primary" style={{ marginTop: "20px", width: "100%" }}>
            Get Loan Quote
          </button>
        </div>
      </div>
    </div>
  )
}
