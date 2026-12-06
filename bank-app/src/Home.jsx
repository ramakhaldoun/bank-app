import Header from './layout/Header.jsx';
import Footer from './layout/Footer.jsx';
import Main from './layout/Main.jsx';
import AccountForm from './layout/AccountForm.jsx';

function Home(props){
  return(
   <div>
    
    <Header />
    <AccountForm />
    <Main accounts={props.accounts}/>
    <Footer />
   </div>
  );
}

export default Home;