// Yasal metinler: oyun (game/) ve web sitesi (site/) bu dosyayı kullanır. Metni değiştirirsen KVKK_V'yi artır;
// oyuncular yeni metni tekrar onaylar. Köşeli parantezli alanları doldur, yayından önce bir avukata okut.
(function(){
const VS={
  ad:'Ahmet Buğra Şahin',
  eposta:'galericisimulasyonu@gmail.com',
  site:'https://bgrsshn.github.io/galericisimulasyonu',
};
const tarih='23 Kasım 2026';
window.KVKK_V='1.3';
window.LEGAL_VS=VS;

window.KVKK_HTML=`
<h2>Kişisel Verilerin Korunması Hakkında Aydınlatma Metni</h2>
<p class="meta">Sürüm ${window.KVKK_V} · Yürürlük: ${tarih}</p>
<p>Bu metin, <b>Galerici Simülasyonu - Al Sat</b> mobil oyununu ve web sürümünü (“Oyun”) kullanan kişilerin (“Oyuncu”, “siz”) kişisel verilerinin 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca nasıl işlendiğini açıklamak amacıyla hazırlanmıştır.</p>

<h3>1. Veri Sorumlusu</h3>
<p>Kişisel verileriniz, veri sorumlusu sıfatıyla <b>${VS.ad}</b> (“Biz”) tarafından işlenmektedir.<br>E-posta: ${VS.eposta}</p>

<h3>2. İşlenen Kişisel Veriler</h3>
<table>
<tr><th>Kategori</th><th>Veriler</th></tr>
<tr><td>Kimlik</td><td>Ad, soyad (isteğe bağlı)</td></tr>
<tr><td>İletişim</td><td>E-posta adresi</td></tr>
<tr><td>Müşteri işlem / hesap</td><td>Kullanıcı kimliği (UID), giriş yöntemi (e-posta, Google veya Apple), Google/Apple hesabınızın bize ilettiği ad ve e-posta, şifrenin geri döndürülemez özeti (şifrenizin kendisini biz göremeyiz), hesap oluşturma ve son giriş tarihleri, aydınlatma metni onay kaydı</td></tr>
<tr><td>Müşteri işlem / satın alma</td><td>Satın aldığınız ürün veya abonelik, satın alma ve yenileme tarihleri, abonelik bitiş tarihi, mağaza işlem kimliği, ülke/para birimi, iade ve iptal durumu. <b>Kart ve ödeme bilgileriniz bize ulaşmaz</b>; ödemeyi Apple veya Google alır.</td></tr>
<tr><td>Pazarlama / reklam</td><td>Uygulama içi reklam gösterimi için cihazın reklam kimliği (iOS'ta yalnızca izin verirseniz IDFA, Android'de AAID), IP adresi, cihaz modeli ve işletim sistemi, uygulama sürümü, kabaca ülke/bölge, reklam gösterim ve tıklama bilgileri. Reklamsız paketi veya VIP aboneliği olan kullanıcılara reklam gösterilmez.</td></tr>
<tr><td>Görsel</td><td>İsteğe bağlı olarak yüklediğiniz profil fotoğrafı</td></tr>
<tr><td>Oyun verileri</td><td>Galeri adı, oyundaki şehir, oyun içi para ve servet; satın alma, günlük ödül ve şans çarkı kayıtları. Araç, ev ve arsalarınızı içeren oyun kaydı yalnızca cihazınızda tutulur.</td></tr>
<tr><td>İşlem güvenliği</td><td>IP adresi, cihaz ve tarayıcı bilgisi, erişim kayıtları (altyapı sağlayıcımız tarafından güvenlik amacıyla otomatik tutulur)</td></tr>
</table>
<p>Oyun; konum, rehber, mikrofon, kamera (fotoğraf seçimi dışında) veya kart/ödeme bilgisi toplamaz. Özel nitelikli kişisel veri (sağlık, din, biyometrik vb.) işlenmez. Lütfen ad, soyad ve galeri adı alanlarına başkasına ait bilgi yazmayın.</p>

<h3>3. İşleme Amaçları</h3>
<ul>
<li>Oyun hesabınızın oluşturulması, girişinizin doğrulanması ve hesabınızın yönetilmesi,</li>
<li>Oyun içi paranızın ve satın aldıklarınızın hesabınıza kaydedilmesi, cihaz değiştirdiğinizde geri yüklenebilmesi,</li>
<li>Türkiye ve il sıralamalarının oluşturulması ve diğer oyunculara gösterilmesi,</li>
<li>Şifre sıfırlama ve hesapla ilgili bildirimlerin gönderilmesi,</li>
<li>Uygulama içi satın almaların ve aboneliklerin doğrulanması, satın aldığınız avantajların hesabınıza tanımlanması, geri yüklenmesi; iade ve iptallerin işlenmesi,</li>
<li>Oyunun ücretsiz sunulabilmesi için uygulama içi reklam gösterilmesi, reklam gösterimlerinin sayılması ve sahte tıklamaların önlenmesi; izin vermeniz halinde ilgi alanlarınıza göre kişiselleştirilmiş reklam gösterilmesi,</li>
<li>Hile, kötüye kullanım ve uygunsuz içeriğin (ör. küfürlü ad) önlenmesi, bilgi güvenliğinin sağlanması,</li>
<li>Talep ve şikâyetlerinizin yanıtlanması, hukuki yükümlülüklerimizin yerine getirilmesi ve yetkili makamların taleplerinin karşılanması.</li>
</ul>

<h3>4. Hukuki Sebepler ve Toplama Yöntemi</h3>
<p>Kişisel verileriniz; Oyun'daki kayıt, giriş ve profil ekranlarından sizin girmenizle, Google veya Apple ile giriş yaptığınızda bu hizmetlerin bize iletmesiyle ve oyunu oynarken otomatik yollarla elektronik ortamda toplanır. Verileriniz KVKK'nın 5. maddesinin 2. fıkrasındaki şu hukuki sebeplere dayanılarak işlenir:</p>
<ul>
<li><b>(c) Sözleşmenin kurulması veya ifası:</b> hesap oluşturma, giriş, oyun kaydı, sıralama, uygulama içi satın almalar ve oyun hizmetinin sunulması,</li>
<li><b>(ç) Hukuki yükümlülüğün yerine getirilmesi:</b> mevzuattan doğan saklama, bildirim ve yetkili makamlara bilgi verme yükümlülükleri,</li>
<li><b>(e) Bir hakkın tesisi, kullanılması veya korunması:</b> olası uyuşmazlıklarda delil olarak kullanılması,</li>
<li><b>(f) Meşru menfaat:</b> bilgi güvenliği, hile ve kötüye kullanımın önlenmesi, oyunun ücretsiz sunulması için kişiselleştirilmemiş reklam gösterilmesi (temel hak ve özgürlüklerinize zarar vermemek kaydıyla).</li>
</ul>
<p><b>Açık rıza (KVKK md. 5/1):</b> Reklam kimliğinizin kişiselleştirilmiş reklam amacıyla kullanılması yalnızca açık rızanıza dayanır. Bu rıza iPhone'da “Uygulamanın sizi takip etmesine izin verilsin mi?” sorusuna verdiğiniz yanıtla (ve gereken bölgelerde Google'ın izin ekranıyla) alınır. Rızanızı istediğiniz zaman iPhone'da Ayarlar → Gizlilik ve Güvenlik → Takip, Android'de Ayarlar → Gizlilik → Reklamlar bölümünden geri alabilirsiniz; bu durumda size kişiselleştirilmemiş reklam gösterilir.</p>
<p>Bu işlemeler için açık rızanız gerekmez; Oyun'daki onay kutusu, bu metni okuduğunuzu ve bilgilendirildiğinizi kayıt altına almak içindir.</p>

<h3>5. Kişisel Verilerin Aktarılması</h3>
<ul>
<li><b>Diğer oyuncular:</b> Sıralamada galeri adınız, şehriniz, profil fotoğrafınız ve oyun içi servetiniz, Oyun'a giriş yapmış diğer oyuncular tarafından görülebilir. Adınız ve soyadınız sıralamada gösterilmez. E-posta adresiniz kimseyle paylaşılmaz.</li>
<li><b>Hizmet sağlayıcılar (veri işleyenler):</b> Hesap, giriş ve veri saklama hizmetleri <b>Google LLC</b>'nin Firebase hizmetleri (Firebase Authentication ve Cloud Firestore) ile sağlanır. Google veya Apple ile giriş yapmayı seçerseniz giriş işlemi <b>Google LLC</b> veya <b>Apple Inc.</b> üzerinden gerçekleşir. Uygulama içi satın almalarda ödeme <b>Apple Inc.</b> (App Store) veya <b>Google LLC</b> (Google Play) tarafından alınır; satın almaların doğrulanması ve abonelik takibi <b>RevenueCat, Inc.</b> (ABD) tarafından, kullanıcı kimliğiniz ve satın alma kayıtlarınız kullanılarak yapılır. Uygulama içi reklamlar <b>Google LLC</b>'nin AdMob hizmetiyle gösterilir; reklam verilerini Google kendi gizlilik politikasına göre işler ve reklamı sunmak için reklam ortaklarıyla paylaşabilir.</li>
<li><b>Yetkili kurum ve kuruluşlar:</b> Hukuki yükümlülük halinde yargı mercileri ve yetkili kamu kurumları.</li>
</ul>
<p><b>Yurt dışına aktarım:</b> Firebase, AdMob ve RevenueCat sunucuları Türkiye dışında (Amerika Birleşik Devletleri ve/veya Avrupa Birliği ülkeleri) bulunduğundan verileriniz yurt dışına aktarılmaktadır. Bu aktarım KVKK'nın 9. maddesi uyarınca, hizmet sağlayıcılarla imzalanan ve Kişisel Verileri Koruma Kurulu'na bildirilen <b>standart sözleşme</b> güvencesine dayanılarak yapılır.</p>
<p>Kişisel verileriniz satılmaz ve kiralanmaz. Reklam amacıyla yalnızca yukarıda belirtilen reklam verileri, reklam hizmet sağlayıcısı Google ile paylaşılır.</p>

<h3>6. Saklama Süresi</h3>
<p>Verileriniz hesabınız açık kaldığı sürece saklanır. Hesabınızı Oyun içinden veya web sitemizdeki hesap silme sayfasından sildiğinizde hesap bilgileriniz, sıralama kaydınız ve oyun kaydınız derhal silinir; hizmet sağlayıcının sistemlerindeki teknik kopyalar en geç 30 gün içinde kalıcı olarak silinir. Satın alma kayıtları, iade ve itirazlar ile hukuki yükümlülükler nedeniyle gerekli olduğu ölçüde ve mevzuattaki süre boyunca saklanabilir. Hukuki yükümlülük veya olası uyuşmazlık nedeniyle saklanması gereken kayıtlar yalnızca ilgili mevzuatta öngörülen süre boyunca saklanır, sonra silinir, yok edilir veya anonim hale getirilir. Cihazınızdaki oyun kaydı, hesabınızı sildiğinizde veya uygulamayı kaldırdığınızda cihazınızdan silinir.</p>

<h3>7. Çocuklar</h3>
<p>Oyun 13 yaşından küçükler için tasarlanmamıştır. 18 yaşından küçükseniz Oyun'u veli veya vasinizin bilgisi ve izniyle kullanmalısınız. 13 yaşından küçük bir çocuğa ait veri işlendiğini fark edersek bu veriyi sileriz; böyle bir durumu fark eden veliler bize ${VS.eposta} adresinden ulaşabilir.</p>

<h3>8. KVKK'nın 11. Maddesi Kapsamındaki Haklarınız</h3>
<p>Bize başvurarak;</p>
<ul>
<li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,</li>
<li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
<li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
<li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
<li>KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
<li>Düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
<li>İşlenen verilerin münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
<li>Kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
</ul>
<p>haklarına sahipsiniz.</p>

<h3>9. Başvuru Yöntemi</h3>
<p>Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak; Türkçe ve yazılı olarak, Oyun'a kayıtlı e-posta adresinizden <b>${VS.eposta}</b> adresine iletebilirsiniz. Başvurunuzda ad, soyad, iletişim bilgileriniz ve talebinizin açıklaması bulunmalıdır. Başvurunuz en geç <b>30 gün</b> içinde ücretsiz olarak sonuçlandırılır; işlemin ayrıca bir maliyet gerektirmesi halinde Kurul'ca belirlenen tarife uygulanabilir. Başvurunuzun reddedilmesi, cevabı yetersiz bulmanız veya süresinde cevap verilmemesi halinde Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.</p>
<h3>10. Avrupa Birliği'ndeki Kullanıcılar</h3>
<p><b>Avrupa Birliği ve Avrupa Ekonomik Alanı'ndaki kullanıcılar:</b> Genel Veri Koruma Tüzüğü (GDPR) kapsamında verilerinize erişme, düzeltme, silme, işlemeyi kısıtlama, itiraz etme ve verilerinizi yapılandırılmış, yaygın kullanılan ve makinece okunabilir bir biçimde alma (<b>veri taşınabilirliği</b>) haklarına sahipsiniz. Rızaya dayanan işlemler (ör. kişiselleştirilmiş reklam) için rızanızı istediğiniz zaman geri alabilirsiniz; bu, geri almadan önceki işlemlerin hukuka uygunluğunu etkilemez. Taleplerinizi ${VS.eposta} adresine iletebilirsiniz. Ayrıca yaşadığınız veya çalıştığınız AB ülkesindeki <b>veri koruma denetim makamına şikâyette bulunma</b> hakkınız vardır.</p>
<p>Hesabınızı ve verilerinizi silmek için başvuru yapmanız gerekmez: Oyun'da <b>Profil → Hesabımı sil</b> adımını veya ${VS.site}/hesap-sil.html sayfasını kullanabilirsiniz.</p>
`;

window.PRIVACY_HTML=`
<h2>Gizlilik Politikası</h2>
<p class="meta">Yürürlük: ${tarih}</p>
<p>Bu politika, <b>Galerici Simülasyonu - Al Sat</b> (“Oyun”) uygulamasının hangi verileri neden topladığını, nasıl sakladığını ve haklarınızı açıklar. Veri sorumlusu: <b>${VS.ad}</b>, ${VS.eposta}. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi için <a href="kvkk.html">KVKK Aydınlatma Metni</a>'ne bakabilirsiniz.</p>

<h3>Topladığımız veriler</h3>
<ul>
<li><b>Hesap:</b> e-posta adresi, giriş yöntemi (e-posta, Google veya Apple), kullanıcı kimliği. Şifreniz yalnızca geri döndürülemez özet olarak Firebase'de tutulur.</li>
<li><b>Profil:</b> galeri adı; isteğe bağlı ad, soyad ve profil fotoğrafı.</li>
<li><b>Oyun:</b> oyun içi para ve servet, oyundaki şehir, satın alma ve ödül kayıtları. Araç, ev ve arsaların yalnızca cihazında saklanır.</li>
<li><b>Reklam:</b> reklam kimliği (iOS'ta yalnızca izin verirsen), IP adresi, cihaz bilgisi, reklam gösterim ve tıklamaları. Bunları reklamları sunan Google AdMob toplar.</li>
<li><b>Satın alma:</b> satın aldığın ürün/abonelik, tarihler, abonelik durumu ve mağaza işlem kimliği. Kart ve ödeme bilgilerin bize ulaşmaz; ödemeyi Apple veya Google alır.</li>
<li><b>Teknik:</b> IP adresi ve cihaz bilgisi; altyapı sağlayıcımız tarafından güvenlik amacıyla otomatik tutulur.</li>
</ul>

<h3>Toplamadığımız veriler</h3>
<p>Konum, rehber, mesajlar, mikrofon, sağlık ve kart/ödeme bilgisi toplanmaz. Oyunda analiz aracı bulunmaz. Oyunu ücretsiz sunabilmek için Google AdMob reklamları gösterilir (en fazla 5 dakikada bir, oyunun doğal aralarında). iPhone'da reklam kimliğin yalnızca “takip” iznini verirsen kişiselleştirilmiş reklam için kullanılır; izin vermezsen kişiselleştirilmemiş reklam görürsün. Reklamları kaldır paketi veya VIP aboneliği olanlara reklam gösterilmez. Oyundaki para, hisse senedi ve kripto paralar tamamen hayalidir. Gerçek parayla oyun parası paketleri, taşınma hakkı, reklamları kaldırma, VIP aboneliği ve Kurucu Paketi satın alınabilir; ancak oyun parası ve sanal varlıklar nakde çevrilemez, satılamaz ve devredilemez.</p>

<h3>Verileri neden kullanıyoruz</h3>
<ul>
<li>Hesabınızı oluşturmak ve girişinizi doğrulamak,</li>
<li>Paranızı ve satın aldıklarınızı hesabınıza kaydedip cihaz değiştirdiğinizde geri yüklemek,</li>
<li>Türkiye ve il sıralamasını göstermek,</li>
<li>Satın almalarını doğrulamak ve avantajlarını hesabına tanımlamak,</li>
<li>Oyunu ücretsiz sunabilmek için reklam göstermek,</li>
<li>Hile ve kötüye kullanımı önlemek, şifre sıfırlama e-postası göndermek.</li>
</ul>

<h3>Kimler görebilir</h3>
<ul>
<li><b>Diğer oyuncular:</b> sıralamada galeri adı, şehir, profil fotoğrafı ve oyun içi servet (ad ve soyad gösterilmez).</li>
<li><b>Google LLC (Firebase):</b> hesap ve veri saklama altyapısı. Veriler ABD ve/veya AB'deki sunucularda saklanır.</li>
<li><b>Apple Inc. / Google LLC:</b> bu hesaplarla giriş yapmayı seçersen ve uygulama içi satın almalarda ödeme için.</li>
<li><b>RevenueCat, Inc. (ABD):</b> satın almaların doğrulanması ve abonelik takibi.</li>
<li><b>Google LLC (AdMob):</b> reklam gösterimi; reklam verilerini <a href="https://policies.google.com/technologies/ads">Google'ın politikasına</a> göre işler.</li>
<li><b>Yetkili makamlar:</b> yalnızca yasal zorunluluk halinde.</li>
</ul>
<p>Verilerinizi satmayız. Reklam için yalnızca yukarıdaki reklam verileri Google ile paylaşılır.</p>

<h3>Cihazınızda tutulanlar</h3>
<p>Oyun kaydınız hızlı açılış için cihazınızda da saklanır; oyunu oynamak için internet bağlantısı gerekir. Oyun, günlük hatırlatma için yalnızca cihazınızda çalışan yerel bildirimler kullanır; sunucudan bildirim gönderilmez.</p>

<h3>Güvenlik</h3>
<p>Veriler cihaz ile sunucu arasında şifreli bağlantıyla (HTTPS/TLS) iletilir. Erişim kuralları gereği her oyuncu yalnızca kendi kaydını okuyup yazabilir; e-posta adresinize başka oyuncular erişemez.</p>

<h3>Saklama ve silme</h3>
<p>Verileriniz hesabınız açık olduğu sürece saklanır. Satın alma kayıtları, yasal yükümlülükler gerektirdiği ölçüde daha uzun saklanabilir. Hesabınızı istediğiniz zaman silebilirsiniz:</p>
<ul>
<li>Oyunda <b>Profil → Hesabımı sil</b>,</li>
<li>veya <a href="hesap-sil.html">Hesap silme sayfası</a> (uygulama yüklü olmasa bile).</li>
</ul>
<p>Silme işleminde hesabınız, sıralama kaydınız, profiliniz ve oyun kaydınız derhal silinir. Hesabı silmek aktif bir aboneliği iptal etmez; aboneliğini App Store veya Google Play'den ayrıca iptal etmelisin. Sağlayıcı sistemlerindeki yedek kopyalar en geç 30 gün içinde kalıcı olarak silinir.</p>

<h3>Çocuklar</h3>
<p>Oyun 13 yaşından küçükler için tasarlanmamıştır ve bu yaştaki çocuklardan bilerek veri toplamayız. Böyle bir durumu fark edersek veriyi sileriz.</p>

<h3>Haklarınız</h3>
<p>KVKK'nın 11. maddesi kapsamındaki haklarınız (bilgi talep etme, düzeltme, silme, itiraz vb.) için <a href="kvkk.html">KVKK Aydınlatma Metni</a>'ne bakın veya ${VS.eposta} adresine yazın. Başvurular en geç 30 gün içinde yanıtlanır.</p>
<p><b>Avrupa Birliği ve Avrupa Ekonomik Alanı'ndaki kullanıcılar:</b> Genel Veri Koruma Tüzüğü (GDPR) kapsamında verilerinize erişme, düzeltme, silme, işlemeyi kısıtlama, itiraz etme ve verilerinizi yapılandırılmış, yaygın kullanılan ve makinece okunabilir bir biçimde alma (<b>veri taşınabilirliği</b>) haklarına sahipsiniz. Rızaya dayanan işlemler (ör. kişiselleştirilmiş reklam) için rızanızı istediğiniz zaman geri alabilirsiniz; bu, geri almadan önceki işlemlerin hukuka uygunluğunu etkilemez. Taleplerinizi ${VS.eposta} adresine iletebilirsiniz. Ayrıca yaşadığınız veya çalıştığınız AB ülkesindeki <b>veri koruma denetim makamına şikâyette bulunma</b> hakkınız vardır.</p>

<h3>Değişiklikler</h3>
<p>Bu politika güncellenirse yeni sürüm bu sayfada yayımlanır; önemli değişikliklerde Oyun içinde tekrar onayınız istenir.</p>

<h3>İletişim</h3>
<p>${VS.ad} · ${VS.eposta}</p>
`;

window.TERMS_HTML=`
<h2>Kullanım Koşulları</h2>
<p class="meta">Sürüm ${window.KVKK_V} · Yürürlük: ${tarih}</p>
<p>Bu koşullar, <b>Galerici Simülasyonu - Al Sat</b> oyununu (“Oyun”) kullanan herkes (“Oyuncu”, “sen”) ile <b>${VS.ad}</b> (“Biz”) arasındaki ilişkiyi düzenler. Oyun'a kayıt olarak veya Oyun'u kullanarak bu koşulları kabul etmiş olursun.</p>

<h3>1. Oyun ve hesap</h3>
<ul>
<li>Oyun bir eğlence ürünüdür. İçindeki tüm kişi, kurum, marka, araç, fiyat, hisse senedi ve kripto paralar hayal ürünüdür; gerçek piyasa, yatırım veya ticaret tavsiyesi değildir.</li>
<li>Hesabını oluştururken doğru bilgi vermeli, giriş bilgilerini korumalısın. Hesabından yapılan işlemlerden sen sorumlusun.</li>
<li>Oyun 13 yaşından küçükler için tasarlanmamıştır; 18 yaşından küçüksen veli veya vasinin izniyle kullanmalısın. Satın almalar için veli izni gerekir.</li>
</ul>

<h3>2. Kurallar</h3>
<ul>
<li>Ad, soyad, galeri adı ve profil fotoğrafında küfür, hakaret, nefret söylemi, müstehcenlik, başkasının kişisel bilgisi veya başkasına ait marka/telif içeren içerik kullanamazsın.</li>
<li>Hile yapmak, oyun kayıtlarını veya sunucu verilerini değiştirmek, açıkları kullanmak, otomatik araç (bot) kullanmak ve diğer oyuncuların deneyimini bozmak yasaktır.</li>
<li>Bu kurallara aykırılıkta içeriğini değiştirebilir, sıralamadan çıkarabilir, hesabını askıya alabilir veya kapatabiliriz. Kurallara aykırılık nedeniyle kapatılan hesaplar için ücret iadesi yapılmaz; kanundan doğan hakların saklıdır.</li>
</ul>

<h3>3. Oyun içi para ve sanal ürünler</h3>
<ul>
<li>Oyun içindeki para, araçlar, hisseler ve kripto paralar sanaldır; gerçek bir değeri yoktur, gerçek paraya çevrilemez, başka bir hesaba devredilemez ve satılamaz.</li>
<li>Gerçek parayla satın aldığın ürünler (oyun parası paketleri, taşınma hakkı, reklamları kaldırma, VIP aboneliği, Kurucu Paketi), sana Oyun'da bu avantajları kullanmak için kişisel, devredilemez ve sınırlı bir kullanım hakkı verir; bir mülkiyet hakkı vermez.</li>
<li><b>Oyun parası ve taşınma hakkı</b> tüketilen ürünlerdir: satın alındığı anda hesabına eklenir. Oyunda harcanan, kaybedilen veya oyunu sıfırlaman ya da hesabını silmen nedeniyle silinen oyun parası geri verilmez. Kullanılmamış taşınma hakları oyunu sıfırlasan da korunur.</li>
<li>Oyun dengesini korumak için avantajların içeriğini makul ölçüde güncelleyebiliriz. Ödediğin dönem için sunulan avantajları önemli ölçüde azaltacak değişiklikleri önceden bildiririz.</li>
</ul>

<h3>4. Uygulama içi satın alma ve abonelik</h3>
<ul>
<li>Tüm ödemeler <b>Apple App Store</b> veya <b>Google Play</b> üzerinden, ilgili mağazanın koşullarına göre yapılır. Fiyatlar satın alma ekranında vergiler dahil gösterilir.</li>
<li><b>VIP otomatik yenilenen bir aboneliktir.</b> Dönem bitiminden en az 24 saat önce iptal edilmezse aynı süre ve o anki fiyatla yenilenir; yenileme ücreti dönem bitiminden önceki 24 saat içinde alınır. Fiyat artışlarında mağazanın kurallarına göre önceden bilgilendirilirsin.</li>
<li>Aboneliğini istediğin zaman App Store hesap ayarlarından veya Google Play → Ödemeler ve abonelikler bölümünden iptal edebilirsin. İptal, ödenmiş dönemin sonunda geçerli olur; o güne kadar avantajlar devam eder.</li>
<li><b>Hesabını silmek aboneliğini iptal etmez</b>; aboneliği mağazadan ayrıca iptal etmelisin.</li>
<li>Satın aldıkların aynı hesapla giriş yaptığın cihazlarda geçerlidir; “Satın alımları geri yükle” ile yeniden tanımlanabilir.</li>
<li><b>Cayma hakkı ve iade:</b> Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesi uyarınca, elektronik ortamda anında ifa edilen ve tüketiciye anında teslim edilen dijital içeriklerde, ifaya onayınla başlandığında cayma hakkı kullanılamaz. Satın almayı onaylayarak avantajların hemen tanımlanmasını kabul etmiş olursun. İade talepleri, ödemeyi alan mağazanın (Apple veya Google) iade politikasına göre o mağazaya yapılır. Ayıplı hizmet dahil kanundan doğan hakların saklıdır.</li>
</ul>

<h3>5. Hizmetin sürekliliği</h3>
<p>Oyun'u “olduğu gibi” sunarız. Bakım, güncelleme, internet veya hizmet sağlayıcı kaynaklı kesintiler yaşanabilir. Oyun'u değiştirme veya makul bir süre önceden duyurarak sonlandırma hakkımız saklıdır; sonlandırma halinde süresi devam eden ücretli abonelikler için kalan döneme ilişkin haklarını mağazanın iade süreciyle kullanabilirsin.</p>

<h3>6. Sorumluluk</h3>
<p>Kanunun izin verdiği ölçüde; Oyun'daki sanal varlıkların kaybından, oyun içi bilgilerin gerçek hayatta kullanılmasından veya hizmet kesintilerinden doğan dolaylı zararlardan sorumlu değiliz. Kast, ağır ihmal ve tüketici mevzuatından doğan sorumluluklarımız saklıdır.</p>

<h3>7. Fikri mülkiyet</h3>
<p>Oyun'un yazılımı, tasarımı, metinleri ve görselleri bize aittir veya lisanslıdır; izinsiz kopyalanamaz, değiştirilemez ve dağıtılamaz. Apple cihazlarında Oyun ayrıca Apple'ın Standart Son Kullanıcı Lisans Sözleşmesi'ne (EULA) tabidir.</p>

<h3>8. Kişisel veriler</h3>
<p>Kişisel verilerin <a href="kvkk.html">KVKK Aydınlatma Metni</a> ve <a href="gizlilik.html">Gizlilik Politikası</a>'na göre işlenir.</p>

<h3>9. Değişiklikler</h3>
<p>Bu koşulları güncelleyebiliriz. Önemli değişikliklerde Oyun içinde bilgilendirilir ve yeniden onayın istenir. Değişiklikleri kabul etmezsen Oyun'u kullanmayı bırakabilir ve hesabını silebilirsin.</p>

<h3>10. Uygulanacak hukuk ve uyuşmazlıklar</h3>
<p>Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır. Tüketici sıfatıyla, parasal sınırlar dahilinde il veya ilçe tüketici hakem heyetlerine, bu sınırları aşan uyuşmazlıklarda tüketici mahkemelerine başvurabilirsin.</p>

<h3>11. İletişim</h3>
<p>${VS.ad} · ${VS.eposta}</p>
`;
})();
