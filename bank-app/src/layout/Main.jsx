function Main(props) {

  return (
    <main>
      <h2>Bank Accounts</h2>

      {props.accounts.map((account) => (
        <div key={account.id} className="account-card">
          <h3>{account.customerName}</h3>
          <p>{account.accountNumber}</p>
          <p>{account.accountType}</p>
        </div>
      ))}

    </main>
  );
}

export default Main;