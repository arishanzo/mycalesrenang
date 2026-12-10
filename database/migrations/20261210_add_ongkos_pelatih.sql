USE `myca_aquatic`;

SET @ongkos_pelatih_exists = (
  SELECT COUNT(*)
  FROM information_schema.columns
  WHERE table_schema = DATABASE()
    AND table_name = 'pelatih_penugasan_siswa'
    AND column_name = 'ongkos_pelatih'
);

SET @ongkos_pelatih_sql = IF(
  @ongkos_pelatih_exists = 0,
  'ALTER TABLE `pelatih_penugasan_siswa` ADD COLUMN `ongkos_pelatih` DECIMAL(12,2) NOT NULL DEFAULT 0.00',
  'SELECT 1'
);

PREPARE ongkos_pelatih_stmt FROM @ongkos_pelatih_sql;
EXECUTE ongkos_pelatih_stmt;
DEALLOCATE PREPARE ongkos_pelatih_stmt;
