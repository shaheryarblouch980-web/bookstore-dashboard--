function Reports({ books }) {
  const total = books.reduce((sum, book) => sum + book.price, 0)

  return (
    <div className="chart">
      <h2>Stock Report</h2>
      <table width="100%" cellPadding="8">
        <thead>
          <tr>
            <th align="left">No.</th>
            <th align="left">Book</th>
            <th align="right">Price</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={book.id}>
              <td>{index + 1}</td>
              <td>{book.title}</td>
              <td align="right">Rs. {book.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Total Value: Rs. {total}</h3>
      <button className="delete" onClick={() => window.print()}>
        🖨️ Print Report
      </button>
    </div>
  )
}

export default Reports