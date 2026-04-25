# P A I E M E N T 

> Güvenli, Merkeziyetsiz ve Minimalist Ödeme Ağı.

PAIEMENT, Stellar Test Ağı (Testnet) üzerinde çalışan, yüksek kaliteli ve minimalist bir tasarıma sahip uçtan uca (full-stack) merkeziyetsiz bir uygulamadır (dApp). Bu proje, kullanıcılara Freighter cüzdanları aracılığıyla güvenli, hızlı ve gerçek zamanlı takip edilebilir bir kripto ödeme deneyimi sunmak için geliştirilmiştir.

## 🌟 Öne Çıkan Özellikler

* **Kusursuz Cüzdan Entegrasyonu:** Freighter eklentisi ile tek tıkla güvenli cüzdan bağlantısı (`@stellar/freighter-api`).
* **Akıllı Sözleşme Altyapısı:** Arka planda **Rust** ve **Soroban** kullanılarak sıfırdan yazılmış, güvenli işlem (payment) mantığı.
* **Gerçek Zamanlı Durum Takibi (Event Listener):** Blokzincire gönderilen işlemin onaylandığı anı yakalayan ve kullanıcıya şık bir bildirim sunan anlık veri senkronizasyonu.
* **Gelişmiş Hata Yönetimi:** Geçersiz adres girişleri, yetersiz bakiye veya reddedilen işlemler için kullanıcı dostu uyarı mekanizmaları.
* **TypeScript ile Tip Güvenliği:** `BigInt` ve `Number` dönüşümleriyle finansal verilerin blokzincire kusursuz aktarımı.
* **Lüks ve Minimalist UI/UX:** Karmaşadan uzak, yüksek moda markalarının estetiğinden ilham alan "Cam Panel" (Glassmorphism) arayüz tasarımı.

## 🎥 Proje Demosu

*(Buraya demo videonuzu sürükleyip bırakın)*

## 🛠️ Teknik Yığın (Tech Stack)

* **Backend / Smart Contract:** Rust, Soroban CLI
* **Frontend:** React, TypeScript, Vite
* **Web3 Entegrasyonu:** Stellar SDK, Freighter API
* **Ağ:** Stellar Testnet

## 🔗 Akıllı Sözleşme Bilgileri

Projenin kalbi olan ödeme sözleşmesi Stellar Testnet üzerinde kalıcı olarak dağıtılmıştır (deploy edilmiştir):
* **Sözleşme ID:** `CBWZZ5KA525JHDXUCAFMJ3NH5FQA7FTVZ6D6SSUP6P33VRJUIMREM3I4`

## 🚀 Kurulum ve Çalıştırma

Projeyi kendi yerel ortamınızda test etmek için:

1. Depoyu klonlayın:
   ```bash
   git clone [https://github.com/Aydanhub/paiement-stellar-dapp.git](https://github.com/Aydanhub/paiement-stellar-dapp.git)
---
