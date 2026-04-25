import { useState, useEffect } from 'react';
import { isAllowed, setAllowed, requestAccess } from '@stellar/freighter-api';
import { Client } from './paiement-client'; 
import './App.css';

// Akıllı sözleşmemizin Test Ağı (Testnet) bağlantı ayarları
const contract = new Client({
  networkPassphrase: "Test SDF Network ; September 2015",
  contractId: "CBWZZ5KA525JHDXUCAFMJ3NH5FQA7FTVZ6D6SSUP6P33VRJUIMREM3I4",
  rpcUrl: "https://soroban-testnet.stellar.org:443",
});

function App() {
  const [userAddress, setUserAddress] = useState('');
  
  const [receiver, setReceiver] = useState('');
  const [amount, setAmount] = useState('');

  // Sayfa açıldığında Freighter cüzdanını kontrol et
  useEffect(() => {
    async function checkFreighter() {
      if (await isAllowed()) {
       
      }
    }
    checkFreighter();
  }, []);

  // Cüzdan Bağlama Fonksiyonu
  const connectWallet = async () => {
    try {
      await setAllowed();
      const response = await requestAccess();
      if (response.error) {
        console.error('Cüzdan hatası:', response.error);
      } else {
        setUserAddress(response.address);
      }
    } catch (error) {
      console.error('Cüzdan bağlantısı reddedildi:', error);
    }
  };

  // İŞTE BÜYÜK FİNAL: Rust Backend'e Veri Gönderen Fonksiyon
  const handlePayment = async () => {
    // 1. Alanların dolu olduğunu kontrol et
    if (!userAddress || !receiver || !amount) {
      alert("Lütfen cüzdanınızı bağlayın ve tüm alanları (Alıcı, Miktar) doldurun.");
      return;
    }

    try {
      console.log("İşlem blokzincire gönderiliyor...");
      
      // 2. Rust ile yazdığımız create_payment fonksiyonunu çağırıyoruz!
      await contract.create_payment({
        sender: userAddress,
        receiver: receiver,
        amount: BigInt(amount)
      });

      // 3. İşlem başarılıysa kullanıcıya haber ver ve miktarı sıfırla
      alert("Harika! Ödeme başarıyla Stellar Test Ağına kaydedildi. ✅");
      setAmount('');
      
    } catch (error) {
      // Hata durumunda konsola yazdır (Freighter'dan red yemiş olabiliriz)
      console.error("İşlem başarısız:", error);
      alert("İşlem sırasında bir hata oluştu. Lütfen konsolu kontrol edin.");
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="logo">PAIEMENT</h1>
        <div className="wallet-section">
          {userAddress ? (
            <span className="address-badge">
              {userAddress.slice(0, 6)}...{userAddress.slice(-4)}
            </span>
          ) : (
            <button className="connect-btn" onClick={connectWallet}>
              CÜZDAN BAĞLA
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        <div className="glass-panel">
          <h2>Ödeme Portalı</h2>
          <p>Güvenli ve merkeziyetsiz işlem ağınıza hoş geldiniz.</p>
          
          <div className="payment-form">
            <input
              type="text"
              placeholder="Alıcı Cüzdan Adresi (G...)"
              value={receiver}
              onChange={(e) => setReceiver(e.target.value)}
              className="lumiere-input"
            />
            <input
              type="number"
              placeholder="Miktar (XLM)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="lumiere-input"
            />
            <button className="submit-btn" onClick={handlePayment}>
              ÖDEMEYİ ONAYLA
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;