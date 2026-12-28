<div align="center">

<img src="docs/site/icon-192.png" width="88" height="88" alt="Haxora logosu" />

# Haxora

**Windows için ücretsiz HaxBall istemcisi.**<br />
HaxBall kendi penceresinde: ayarlanabilir kare hızı, otomatik maç kaydı, klipler, sıralama ve botlu antrenman.

[English](README.md) · **Türkçe**

[![Son sürüm](https://img.shields.io/github/v/release/nycroxdev/Haxora-haxball-client?label=s%C3%BCr%C3%BCm&style=flat-square&labelColor=173247&color=4f8fbd)](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest)
[![İndirme](https://img.shields.io/github/downloads/nycroxdev/Haxora-haxball-client/total?label=indirme&style=flat-square&labelColor=173247&color=4f8fbd)](https://github.com/nycroxdev/Haxora-haxball-client/releases)
[![Windows 10 ve 11, 64-bit](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-4f8fbd?style=flat-square&labelColor=173247)](#kurulum)

**[Windows için indir](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora-Setup.exe)** · [Kurulumsuz ZIP](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora.zip) · [Web sitesi](https://nycroxdev.github.io/Haxora-haxball-client/) · [Sorun bildir](https://github.com/nycroxdev/Haxora-haxball-client/issues)

<img src="docs/site/shots/rooms-tr.webp" width="900" alt="Haxora oda listesi: arama, doluluk, uzaklık, favoriler ve performans özeti" />

</div>

## Nedir?

Haxora, [HaxBall](https://www.haxball.com/play)’ı tarayıcı sekmesi yerine kendi penceresinde açar. Aynı odalara girer, aynı oyuncularla oynarsın. Ücretsiz, reklamsız ve oynamak için hesap istemez.

## Özellikler

| | |
| :--- | :--- |
| **Kare hızı** | Ekranınla eşitle ya da sınırı kaldır. Pencere arka plandayken oyun yavaşlamaz. |
| **Oda listesi** | Oda adını ara veya bağlantıyı aynı kutuya yapıştır. Favoriler, son girilen oda ve dolu odaya otomatik katılma. |
| **Maç Merkezi** | Maçlarını kaydeder, son 5 tanesini saklar. Gole atla; topa sahip olma, şut, xG, pas ve kurtarışlara bak. Her `.hbr2` dosyasını açar. |
| **Klipler** | Maçta `R` tuşu son 15 saniyeyi saklar. Kırp, kodla paylaş ya da WebM video olarak indir. |
| **Antrenman** | Kaleci ve pres botu, taktik tahtası, pozisyon stüdyosu, kendi `.hbs` haritan ve ortak antrenman. |
| **Saha tasarımı** | 18 skorbord, 8 stadyum, 8 top görünümü, mini harita, takım renkleri, gol efektleri, koyu ve açık tema. |
| **Sıralama** | Haftalık, aylık ve genel sıralama, oyuncu profilleri, seviye ve 37 başarım. |
| **Arkadaşlar** | Kim çevrimiçi, hangi odada gör; yanına katıl, maçtan çıkmadan mesajlaş. |
| **Yerel susturma** | Bir oyuncunun mesajlarını yalnızca senin ekranında gizler. Sohbeti bot ileten odalarda da çalışır. |
| **Bağlantılar** | Spotify kontrolü ve Discord Rich Presence. |

Her özelliğin ekran görüntülü anlatımı [özellikler sayfasında](https://nycroxdev.github.io/Haxora-haxball-client/ozellikler/).

## Ekran görüntüleri

| Maç Merkezi | Oda içi lobi |
| :---: | :---: |
| <img src="docs/site/shots/match-center-tr.webp" alt="Haxora Maç Merkezi’nde gol işaretleriyle HaxBall maç kaydı" /> | <img src="docs/site/shots/lobby-tr.webp" alt="Takımlar, maç ayarları ve saha tasarımıyla Haxora oda içi lobisi" /> |
| **Antrenman** | **Sıralama** |
| <img src="docs/site/shots/training-tr.webp" alt="Kaleci botuna karşı Haxora antrenmanı" /> | <img src="docs/site/shots/leaderboard-tr.webp" alt="Haxora oyuncu sıralaması" /> |

## Kurulum

64-bit **Windows 10 veya 11** gerekir.

1. [`Haxora-Setup.exe`](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora-Setup.exe) dosyasını indirip çalıştır. Kurmak istemezsen [`Haxora.zip`](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora.zip) arşivini çıkar ve `Haxora.exe` dosyasını aç.
2. Dilini ve oyuncu adını seç.
3. Listeden bir odaya gir.

> [!NOTE]
> Windows “bilgisayarınızı korudu” derse **Ek bilgi**, ardından **Yine de çalıştır** seçeneğine tıkla. Uyarı, Haxora’nın ücretli kod imzalama sertifikası olmadığı için çıkar. Programı yalnızca bu deponun [Sürümler](https://github.com/nycroxdev/Haxora-haxball-client/releases) sayfasından indir.

<details>
<summary>İndirdiğin dosyayı doğrula</summary>
<br />

Her sürümün notlarında iki dosyanın da SHA-256 özeti yazar. Seninkini PowerShell’de hesaplayıp karşılaştır:

```powershell
Get-FileHash .\Haxora-Setup.exe -Algorithm SHA256
```

</details>

## Kısayollar

| Nerede | Tuş | Ne yapar |
| :--- | :--- | :--- |
| Maç | `R` | Son 15 saniyeyi klip olarak saklar (tuş ve süre değişir) |
| Maç | `F8` | Kare süresi ve ağ ölçümleri |
| Her yerde | `F11` | Tam ekran |
| Antrenman | `F` / `G` / `R` | Topu ortala / önüne getir / pozisyonları sıfırla |
| Klipler | `Boşluk` / `Z` / `←` `→` | Oynat, duraklat / yavaş çekim / 2 saniye sar |

## Rehberler

- [HaxBall FPS nasıl artırılır?](https://nycroxdev.github.io/Haxora-haxball-client/haxball-fps-artirma/)
- [HaxBall maç kaydı (.hbr2) nasıl izlenir, klip nasıl alınır?](https://nycroxdev.github.io/Haxora-haxball-client/haxball-mac-kaydi/)

## Sorular

**Tarayıcıdan oynayanlarla aynı odada oynayabilir miyim?**<br />
Evet. Haxora aynı HaxBall odalarına bağlanır.

**Hesap ne işe yarıyor?**<br />
Arkadaş listesi, özel mesaj, ayar eşitleme ve klip yayımlama için. Oynamak için gerekmez.

**Hangi veriyi gönderiyor?**<br />
Maçtan sonra adsız bir akıcılık özeti gider: takılma sayısı, kare hızı modu ve donanım sınıfı. Ad, hesap ya da oda bilgisi içermez, *Ayarlar › Performans* bölümünden kapanır. Kayıtların, sen paylaşmadıkça bilgisayarında kalır.

**Mac veya Linux sürümü var mı?**<br />
Şu an yok.

## Geri bildirim

[GitHub’da bir konu aç](https://github.com/nycroxdev/Haxora-haxball-client/issues); Haxora sürümünü, sorunu tekrar oluşturma adımlarını ve varsa ekran görüntüsünü ekle.

---

<sub>Haxora bağımsız bir projedir, HaxBall ile resmî bir bağı yoktur. [node-haxball](https://github.com/wxyz-abcd/node-haxball) üzerine kurulu. Geliştiren: [nycrox](https://github.com/nycroxdev).</sub>
