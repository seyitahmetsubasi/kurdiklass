# Veritabanı yedeği

Her pazar 03:00'te (İstanbul) GitHub, Supabase veritabanının yedeğini alır
(`.github/workflows/db_yedek.yml`). Yedek şifrelenir ve 90 gün saklanır.
İstersen **Actions > Veritabanı yedeği (haftalık) > Run workflow** ile hemen de alabilirsin.

## Yedeği indirmek

1. GitHub'da **Actions** sekmesi > **Veritabanı yedeği (haftalık)**.
2. İstediğin çalışmayı aç, en altta **Artifacts** bölümünden `kurdiklass-db-YYYY-AA-GG` dosyasını indir.
3. İnen zip'in içinde `kurdiklass-db-YYYY-AA-GG.tar.gz.gpg` vardır.

## Yedeği açmak

`BACKUP_PASSPHRASE` olarak kaydettiğin parola gerekir. Parola olmadan yedek açılamaz.

```
gpg -d kurdiklass-db-YYYY-AA-GG.tar.gz.gpg | tar -xzf -
```

Çıkan dosyalar: `roles.sql`, `schema.sql`, `data.sql`.

## Geri yüklemek (yeni ve boş bir Supabase projesine)

```
psql --single-transaction --variable ON_ERROR_STOP=1 \
  --file roles.sql --file schema.sql \
  --command 'SET session_replication_role = replica' \
  --file data.sql \
  --dbname "YENI_PROJENIN_BAGLANTI_ADRESI"
```

Kaynak: Supabase belgeleri, "Backup and restore using the CLI".
Dosyalar (R2'deki materyaller) bu yedeğe dahil değildir; onlar Cloudflare R2'de durur.
