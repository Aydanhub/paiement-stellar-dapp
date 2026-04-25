import { useState } from 'react';
import * as StellarSdk from '@stellar/stellar-sdk';
import './App.css';

function App() {
  const [status, setStatus] = useState('Ağ bekleniyor...');
  const [balance, setBalance] = useState('-- XLM');

  // Testnet cüzdan adresin
  const publicKey = 'GDQPWCEALOTDSEH6YVKOYAL46X5OJVZ6O6WNCV2WID5U4Y3T5B76G5K6';

  const checkBalance = async () => {
    setStatus('Blokzincir ile iletişim kuruluyor...');
    
    try {
      // Kurduğumuz Stellar SDK'yı kullanarak Testnet'e bağlanıyoruz
      const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
      
      // Hesabı sorguluyoruz
      const account = await server.loadAccount(publicKey);
      
      // Native (XLM) bakiyesini buluyoruz
      const nativeBalance = account.balances.find(b => b.asset_type === 'native');
      
      if (nativeBalance) {
        setBalance(`${parseFloat(nativeBalance.balance).toFixed(2)} XLM`);
        setStatus('Bağlantı Başarılı.');
      }
    } catch (error) {
      console.error('Sistem Hatası:', error);
      setStatus('Hata: Cüzdan bulunamadı veya ağ sorunu.');
      setBalance('Hata');
    }
  };

  return (
    <div className="app-container">
      <div className="wallet-card">
        <h1 className="brand-title">Stellar</h1>
        <div className="brand-subtitle">Decentralized Protocol</div>
        
        <div className="status-text">{status}</div>
        
        <button className="action-btn" onClick={checkBalance}>
          Cüzdanı Doğrula
        </button>
        
        <div className="balance-display">{balance}</div>
      </div>
    </div>
  );
}

export default App;