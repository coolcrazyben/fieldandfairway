export default function HowItWorks() {
  const steps = [
    {
      n: '1',
      title: 'Post what you have',
      body: 'Describe the experience you\'re offering — golf rounds, land access, a fishing charter, tickets. Be specific and honest.',
    },
    {
      n: '2',
      title: 'Browse and propose a trade',
      body: 'Find something you want, send a trade request, and work out the details directly. No middleman, no fees to message.',
    },
    {
      n: '3',
      title: 'Trade safely with verified members',
      body: 'Every member is encouraged to verify their phone, ID, and build a trade history. Ratings and badges help you choose confidently.',
    },
  ]

  return (
    <div>
      <div className="section">
        <div className="section-head">
          <div>
            <div className="eyebrow">How it works</div>
            <h2>Simple, safe trades</h2>
            <p>No cash required. Just great experiences swapped between people who get it.</p>
          </div>
        </div>
      </div>
      <div className="steps">
        {steps.map((step) => (
          <div key={step.n} className="step">
            <div className="n">{step.n}</div>
            <h4>{step.title}</h4>
            <p>{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
