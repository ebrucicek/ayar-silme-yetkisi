### Bu örnek, bir ayarı kullanıcının isteğine bağlı olarak silme mantığını gösterir.

#### Ayar Objesi: settings içinde tema, bildirim ve debug bilgileri bulunur.

#### Kullanıcı Onayı:

#### confirm() ile kullanıcıya debug ayarını silmek isteyip istemediği sorulur.

#### Silme İşlemi:

#### Eğer kullanıcı onay verirse delete ile settings.debug silinir.

#### Onay verilmezse "Ayarları değiştirmediniz." mesajı gösterilir.

#### Sonuç Gösterimi: Güncellenmiş settings objesi console.log() ile konsola yazdırılır.