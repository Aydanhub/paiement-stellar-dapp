import * as StellarSdk from '@stellar/stellar-sdk';

const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");

// --- GLOBAL DURUM DEĞİŞKENLERİ ---
// Uygulama artık bakiyeyi ve bağlantı durumunu aklında tutacak
let currentBalance = 0; 
let isConnected = false;

// Sekme Geçişleri
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});

// --- CÜZDAN BAĞLANTISI ---
const connectBtn = document.getElementById('connect-btn');
const displayAddress = document.getElementById('display-address');
const balanceDisplay = document.getElementById('balance-display');

connectBtn.addEventListener('click', async () => {
  connectBtn.innerText = 'Connecting...';
  
  try {
    const pair = StellarSdk.Keypair.random();
    const publicKey = pair.publicKey();

    await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`);
    
    const account = await server.loadAccount(publicKey);
    
    // Bakiyeyi global değişkene kaydet
    account.balances.forEach(b => {
      if (b.asset_type === 'native') currentBalance = parseFloat(b.balance);
    });

    isConnected = true;
    displayAddress.innerText = publicKey;
    
    // Arayüze güncel bakiyeyi bas
    updateBalanceUI();
    
    ['server-check', 'asset-check', 'ready-check'].forEach(id => {
      document.getElementById(id).innerText = "✔";
      document.getElementById(id).style.color = "#00f2fe";
    });

    connectBtn.innerText = '✔ Connected';
    connectBtn.disabled = true;

  } catch (error) {
    console.error(error);
    connectBtn.innerText = 'Error!';
  }
});

// Bakiyeyi ekrana yazdıran yardımcı fonksiyon
function updateBalanceUI() {
  balanceDisplay.innerHTML = `<span style="color:#00f2fe; font-size:32px; font-weight: bold;">${currentBalance.toFixed(2)} XLM</span>`;
}


// --- ALGORITHM HUB (SATIN ALMA) İŞLEMLERİ ---
document.querySelectorAll('.action-buy').forEach(button => {
  button.addEventListener('click', (e) => {
    // 1. Bağlantı Kontrolü
    if(!isConnected) {
      alert("⚠️ Lütfen işlem yapmadan önce cüzdanınızı bağlayın!");
      return;
    }
    
    const card = e.target.closest('.market-card');
    const title = card.querySelector('h3').innerText;
    const priceText = card.querySelector('.price-value').innerText;
    
    // Fiyat metninden sadece sayıyı çek (Örn: "50.00 XLM" -> 50.00)
    const priceAmount = parseFloat(priceText.replace(' XLM', ''));
    
    // 2. Bakiye Kontrolü
    if (currentBalance < priceAmount) {
      alert(`❌ YETERSİZ BAKİYE!\n\nBu varlığı almak için ${priceAmount} XLM gerekiyor.\nMevcut Bakiyeniz: ${currentBalance.toFixed(2)} XLM`);
      return;
    }
    
    const confirmBuy = confirm(`"${title}" algoritmasını ${priceAmount} XLM karşılığında satın almak istiyor musunuz?`);
    
    if(confirmBuy) {
      e.target.innerText = "⏳ Ödeme İşleniyor...";
      e.target.disabled = true;
      
      // Stellar Ağı Simülasyonu
      setTimeout(() => {
        // 3. Bakiyeden Düşüm Yap
        currentBalance -= priceAmount;
        
        // 4. Ana Ekrandaki (Dashboard) Bakiyeyi Güncelle
        updateBalanceUI();
        
        // Butonu Başarılı Haline Getir
        e.target.innerText = "✔ Sahipsiniz";
        e.target.style.background = "rgba(16, 185, 129, 0.15)";
        e.target.style.color = "#10b981";
        e.target.style.borderColor = "#10b981";
        
        // Dekont/Bilgi Mesajı
        alert(`✅ İŞLEM BAŞARILI!\n\nHesabınızdan ${priceAmount.toFixed(2)} XLM tahsil edildi.\nKalan Bakiyeniz: ${currentBalance.toFixed(2)} XLM`);
      }, 1500);
    }
  });
});


// --- ASSET CONTROLLER (METADATA) İŞLEMLERİ ---
const btnUpdateMeta = document.getElementById('btn-update-meta');
if(btnUpdateMeta) {
  btnUpdateMeta.addEventListener('click', () => {
    const assetCode = document.getElementById('update-asset-code').value;
    const version = document.getElementById('update-version').value;
    
    if(!isConnected) {
      alert("⚠️ Lütfen işlemi imzalamak için önce cüzdanınızı bağlayın!");
      return;
    }

    if(!assetCode || !version) {
      alert("⚠️ Lütfen hedef Asset Code ve Version parametrelerini girin.");
      return;
    }

    btnUpdateMeta.innerText = "⏳ Generating Signature...";
    btnUpdateMeta.style.opacity = "0.7";
    
    setTimeout(() => {
      btnUpdateMeta.innerText = "📡 Broadcasting to Testnet...";
      
      setTimeout(() => {
        alert(`✅ BAŞARILI: [${assetCode.toUpperCase()}] için "${version}" güncellemesi ağda onaylandı.\n\nTransaction ID: \n${Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)}`);
        
        btnUpdateMeta.innerText = "Sign & Broadcast Transaction";
        btnUpdateMeta.style.opacity = "1";
        document.getElementById('update-asset-code').value = "";
        document.getElementById('update-version').value = "";
        document.getElementById('update-notes').value = "";
      }, 1500);
    }, 1000);
  });
}