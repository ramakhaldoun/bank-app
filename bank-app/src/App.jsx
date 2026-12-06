
import { useState } from 'react';
import Home from './Home';

function App() {

  const [state, setState] = useState({
    accounts: [
      {
        id: 1,
        customerName: "Israa Othman",
        accountNumber: "123456",
        accountType: "Savings"
      },
      {
        id: 2,
        customerName: "Ahmad Zahran",
        accountNumber: "987654",
        accountType: "Student accounts"
      },
      {
        id: 3,
        customerName: "Rama khaldoun",
        accountNumber: "987687",
        accountType: "Student accounts"
      },
      {
        id: 4,
        customerName: "lana khaled",
        accountNumber: "987826",
        accountType: "Savings"
      }
    ],
    numberOfAccounts: 4
  });

  return <Home accounts={state.accounts} />;
}

export default App;
