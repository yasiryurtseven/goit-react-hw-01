import css from "./TransactionHistory.module.css"


const TransactionHistory = ({items}) => {
return(
    <table className={css.table}>
  <thead className={css.tableHead}>
    <tr >
      <th>Type</th>
      <th>Amount</th>
      <th>Currency</th>
    </tr>
  </thead>
<tbody>
    {items.map((item) => (
<tr key={item.id}>
      <td className={css.row}>{item.type}</td>
      <td className={css.row}>{item.amount}</td>
      <td className={css.row}>{item.currency}</td>
    </tr>
    ))}
    
  </tbody>
</table>
    )};

export default TransactionHistory;