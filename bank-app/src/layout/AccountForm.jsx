
import { useState } from 'react';

function AccountForm(props) {

  // Store the values entered by the user
  const [customerName, setCustomerName] = useState("");
  const [accountType, setAccountType] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  // Handle form submission
  function handleSubmit(event) {
    event.preventDefault();

    // Create a new account object
    const newAccount = {
      id: Date.now(),
      customerName: customerName,
      accountNumber: accountNumber,
      accountType: accountType
    };

    // Send the new account to App.jsx
    props.addAccount(newAccount);

    // Clear the form after submission
    setCustomerName("");
    setAccountType("");
    setAccountNumber("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <h1>Add New Account</h1>

      <label htmlFor="username">Username</label>
      <input
        type="text"
        id="username"
        value={customerName}
        onChange={(event) => setCustomerName(event.target.value)}
        required
      />

      <br />

      <label htmlFor="accountType">Account Type</label>
      <input
        type="text"
        id="accountType"
        value={accountType}
        onChange={(event) => setAccountType(event.target.value)}
        required
      />

      <br />

      <label htmlFor="accountNumber">Account Number</label>
      <input
        type="text"
        id="accountNumber"
        value={accountNumber}
        onChange={(event) => setAccountNumber(event.target.value)}
        required
      />

      <br />

      <button type="submit">Add Account</button>

    </form>
  );
}

export default AccountForm;
