function Dashboard({ books }) {
  const total = books.reduce((sum, book) => sum + book.price, 0)
  const average = books.length ? Math.round(total / books.length) : 0
  const highest = books.length ? Math.max(...books.map((b) => b.price)) : 0

  const cards = [
    ['📚 Total Books', books.length],
    ['💰 Stock Value', 'Rs. ' + total],
    ['📊 Average Price', 'Rs. ' + average],
    ['⭐ Highest Price', 'Rs. ' + highest],
  ]

  const groups = [
    ['Under 1000', books.filter((b) => b.price < 1000).length],
    ['1000 to 2000', books.filter((b) => b.price >= 1000 && b.price <= 2000).length],
    ['Above 2000', books.filter((b) => b.price > 2000).length],
  ]
  const biggest = Math.max(1, ...groups.map((g) => g[1]))

  return (
    <div>
      <div className="stats">
        {cards.map(([label, value]) => (
          <div className="stat" key={label}>
            <p>{label}</p>
            <h2>{value}</h2>
          </div>
        ))}
      </div>

      <div className="chart">
        <h2>Books by Price Range</h2>
        <div className="columns">
          {groups.map(([label, count]) => (
            <div className="column" key={label}>
              <b>{count}</b>
              <div className="bar" style={{ height: (count / biggest) * 150 }}></div>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard