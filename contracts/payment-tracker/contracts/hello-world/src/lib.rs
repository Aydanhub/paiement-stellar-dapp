#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env};

// Django'daki veritabanı modelimiz (class Payment(models.Model): ...)
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct PaymentRecord {
    pub sender: Address,       // Parayı gönderen cüzdan
    pub receiver: Address,     // Parayı alacak cüzdan
    pub amount: i128,          // Ödeme miktarı
    pub is_completed: bool,    // Ödeme tamamlandı mı?
}

#[contract]
pub struct PaymentTrackerContract;

// Bu model üzerinde yapacağımız işlemler (iş mantığı) buraya gelecek
#[contractimpl]
impl PaymentTrackerContract {
    
// 1. YENİ ÖDEME OLUŞTURMA
    pub fn create_payment(env: Env, sender: Address, receiver: Address, amount: i128) {
        // İşlemi yapan cüzdanın gerçekten o kişi olduğunu doğruluyoruz
        sender.require_auth();

        // Veri modelimizden yeni bir kayıt (instance) yaratıyoruz
        let record = PaymentRecord {
            sender: sender.clone(),
            receiver,
            amount,
            is_completed: false, // Yeni ödeme doğal olarak beklemede başlar
        };

        // Bu kaydı blokzincir veritabanına kalıcı (persistent) olarak kaydediyoruz
        env.storage().persistent().set(&sender, &record);
    }

    // 2. ÖDEME BİLGİSİNİ OKUMA
    pub fn get_payment(env: Env, sender: Address) -> PaymentRecord {
        // Veritabanından gönderici adresine göre arama yapıp sonucu döndürüyoruz
        env.storage().persistent().get(&sender).unwrap()
    }

    // 3. ÖDEMEYİ TAMAMLANDI OLARAK GÜNCELLEME
    pub fn complete_payment(env: Env, sender: Address) {
        sender.require_auth();

        // Önce mevcut kaydı veritabanından çek (mut: değiştirilebilir olduğunu belirtir)
        let mut record: PaymentRecord = env.storage().persistent().get(&sender).unwrap();

        // Kaydın durumunu güncelle
        record.is_completed = true;

        // Güncellenmiş veriyi veritabanına tekrar yaz (üzerine yaz)
        env.storage().persistent().set(&sender, &record);

env.storage().persistent().set(&sender, &record);
    }
}
// Bu bölümün sadece test aşamasında derlenmesini sağlar
#[cfg(test)]
mod test {
    use super::*; // Yukarıda yazdığımız sözleşmeyi testin içine aktarır
    use soroban_sdk::{testutils::Address as _, Address, Env};

    #[test]
    fn test_payment_flow() {
        // 1. Sanal bir blokzincir ortamı ve sahte cüzdanlar oluşturuyoruz
        let env = Env::default();
        let sender = Address::generate(&env);
        let receiver = Address::generate(&env);

        // 2. Sözleşmemizi bu sanal ortama kaydediyoruz
        let contract_id = env.register_contract(None, PaymentTrackerContract);
        let client = PaymentTrackerContractClient::new(&env, &contract_id);

        // 3. Güvenlik izinlerini (require_auth) test için otomatik onaylatıyoruz
        env.mock_all_auths();

        // 4. Yazdığımız fonksiyonu çağırıp 500 birimlik ödemeyi oluşturuyoruz
        client.create_payment(&sender, &receiver, &500);

        // 5. Kaydı okuyup (get_payment) değerlerin doğru kaydedildiğini doğruluyoruz (assert)
        let record = client.get_payment(&sender);
        assert_eq!(record.amount, 500);
        assert_eq!(record.is_completed, false);
    }
}