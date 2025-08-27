import React, { useState } from 'react';
import './App.css';
import LoginScreen from './components/LoginScreen';
import PaymentEntryScreen from './components/PaymentEntryScreen';
import ReceiptScreen from './components/ReceiptScreen';

function App() {
  const [screen, setScreen] = useState('login'); // 'login', 'payment', or 'receipt'
  const [userData, setUserData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);

  const handleLogin = (data) => {
    setUserData(data);
    setScreen('payment');
  };

  const handlePaymentSubmit = (data) => {
    setPaymentData(data);
    setScreen('receipt');
  };

  const handleBack = () => {
    if (screen === 'payment') {
      setScreen('login');
    } else if (screen === 'receipt') {
      setScreen('payment');
    }
  };

  return (
    <div className="App">
      {screen === 'login' && <LoginScreen onLogin={handleLogin} />}
      {screen === 'payment' && <PaymentEntryScreen onSubmit={handlePaymentSubmit} onBack={handleBack} />}
      {screen === 'receipt' && <ReceiptScreen userData={userData} paymentData={paymentData} onBack={handleBack} />}
    </div>
  );
}

export default App;
