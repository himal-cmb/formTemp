import { useState } from 'react';
import Header from './components/Header';
import RegistrationForm from './components/RegistrationForm';
import SuccessMessage from './components/SuccessMessage';
import SubmittedDetails from './components/SubmittedDetails';
import Footer from './components/footer';
import './App.css';

function App() {
  const [successMessage, setSuccessMessage] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleFormSubmit = (data) => {
    setSuccessMessage('Student event registration submitted successfully!');
    setSubmittedData(data);
  };

  return (
    <div id="root">
      <Header />
      
      <main className="container">
        <SuccessMessage message={successMessage} />
        
        <RegistrationForm 
          onFormSubmit={handleFormSubmit}
        />
        
        <SubmittedDetails data={submittedData} />
      </main>

      <Footer />
    </div>
  );
}

export default App;