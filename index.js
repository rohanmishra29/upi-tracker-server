const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 3002

app.use(cors())
app.use(express.json())

const INSIGHT_TEMPLATES = [
  (data) => `Your spending this period totals ₹${Math.round(data.totalDebit).toLocaleString('en-IN')} against ₹${Math.round(data.totalCredit).toLocaleString('en-IN')} in credits. Your current balance of ₹${Math.round(data.currentBalance).toLocaleString('en-IN')} reflects healthy cash flow — keep an eye on discretionary categories like dining and shopping if you want to build savings faster.`,

  (data) => `You're maintaining a balance of ₹${Math.round(data.currentBalance).toLocaleString('en-IN')}. Based on your recent transactions, a notable portion of spending is going toward bills and utilities — consider setting up automated reminders to track these recurring costs over time.`,

  (data) => `Nice work tracking your transactions! With ₹${Math.round(data.totalCredit).toLocaleString('en-IN')} credited and ₹${Math.round(data.totalDebit).toLocaleString('en-IN')} spent, you're saving roughly ${data.totalCredit > 0 ? Math.round(((data.totalCredit - data.totalDebit) / data.totalCredit) * 100) : 0}% of your inflow this period. Small recurring subscriptions are worth a periodic review.`,

  (data) => `Your transaction history shows a mix of essential and discretionary spending. At ₹${Math.round(data.currentBalance).toLocaleString('en-IN')} current balance, you have a reasonable buffer. Try categorizing upcoming expenses as "needs" vs "wants" to identify quick wins for saving.`,
]

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

app.post('/api/insight', (req, res) => {
  const { totalCredit, totalDebit, currentBalance } = req.body

  const template = pick(INSIGHT_TEMPLATES)
  const insightText = template({ totalCredit: totalCredit || 0, totalDebit: totalDebit || 0, currentBalance: currentBalance || 0 })

  // Simulate realistic API delay
  setTimeout(() => {
    res.json({ insight: insightText })
  }, 700 + Math.random() * 900)
})

app.get('/', (req, res) => {
  res.send('UPI Tracker backend is running! (Mock AI Mode)')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} — MOCK AI MODE (no API costs)`)
})
