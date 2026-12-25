CREATE TABLE IF NOT EXISTS `AdminUser` (
  `id` VARCHAR(191) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `password_hash` VARCHAR(191) NOT NULL,
  `last_login_at` DATETIME(3) NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL,
  UNIQUE INDEX `AdminUser_email_key`(`email`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `SiteSetting` (
  `key` VARCHAR(191) NOT NULL,
  `value` JSON NOT NULL,
  PRIMARY KEY (`key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `BannerSlide` (
  `id` VARCHAR(191) NOT NULL,
  `image` VARCHAR(191) NOT NULL,
  `title` VARCHAR(500) NOT NULL,
  `description` TEXT NOT NULL,
  `badge` VARCHAR(191) NOT NULL,
  `object_position` VARCHAR(191) NULL,
  `sort_order` INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `GalleryItem` (
  `id` VARCHAR(191) NOT NULL,
  `section` VARCHAR(191) NOT NULL,
  `title` VARCHAR(500) NOT NULL,
  `description` TEXT NOT NULL,
  `src` VARCHAR(191) NOT NULL,
  `alt` VARCHAR(500) NOT NULL,
  `date` DATE NOT NULL,
  `category` VARCHAR(191) NOT NULL,
  `tags` JSON NULL,
  `sort_order` INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Partner` (
  `id` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `logo` VARCHAR(191) NOT NULL,
  `logo_light` VARCHAR(191) NULL,
  `logo_class_name` VARCHAR(191) NULL,
  `website` VARCHAR(191) NOT NULL,
  `description` TEXT NOT NULL,
  `type` VARCHAR(191) NULL,
  `projects` JSON NOT NULL,
  `sort_order` INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `StrategicPartner` (
  `id` VARCHAR(191) NOT NULL DEFAULT 'default',
  `name` VARCHAR(191) NOT NULL,
  `logo` VARCHAR(191) NOT NULL,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Member` (
  `id` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `nickname` VARCHAR(191) NULL,
  `role` VARCHAR(191) NOT NULL,
  `bio` TEXT NOT NULL,
  `image` VARCHAR(191) NOT NULL,
  `image_version` INTEGER NULL,
  `github` VARCHAR(191) NULL,
  `linkedin` VARCHAR(191) NULL,
  `sort_order` INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `TeamRole` (
  `id` VARCHAR(191) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `member_github` VARCHAR(191) NOT NULL,
  `level` INTEGER NOT NULL,
  `sort_order` INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Project` (
  `slug` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `description` TEXT NOT NULL,
  `tags` JSON NOT NULL,
  `branch` VARCHAR(191) NOT NULL,
  `commit` VARCHAR(191) NOT NULL,
  `license` VARCHAR(191) NULL,
  `upcoming` BOOLEAN NOT NULL DEFAULT false,
  `banner` VARCHAR(191) NOT NULL,
  `banner_light` VARCHAR(191) NULL,
  `body_markdown` LONGTEXT NOT NULL,
  `sort_order` INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (`slug`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Event` (
  `slug` VARCHAR(191) NOT NULL,
  `order_num` INTEGER NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `tagline` TEXT NOT NULL,
  `summary` TEXT NOT NULL,
  `description` TEXT NOT NULL,
  `url` VARCHAR(191) NULL,
  `role` VARCHAR(191) NOT NULL,
  `client` VARCHAR(191) NOT NULL,
  `event_organizers` JSON NOT NULL,
  `event_organizers_note` TEXT NOT NULL,
  `image` VARCHAR(191) NOT NULL,
  `logo` VARCHAR(191) NOT NULL,
  `secondary_logo` VARCHAR(191) NULL,
  `tags` JSON NOT NULL,
  `show_platform_details` BOOLEAN NOT NULL,
  `platform_intro` TEXT NULL,
  `problem` TEXT NULL,
  `public_experience_intro` TEXT NULL,
  `public_platform_features` JSON NULL,
  `organizer_intro` TEXT NULL,
  `organizer_modules` JSON NULL,
  `infrastructure` TEXT NULL,
  `collaboration` JSON NULL,
  `planned_highlights` JSON NULL,
  `program_phases` JSON NULL,
  `status_note` TEXT NOT NULL,
  `partnership_quote` TEXT NULL,
  `partnership_quote_attribution` VARCHAR(191) NULL,
  `status` VARCHAR(191) NOT NULL,
  `gallery` JSON NULL,
  `gallery_sections` JSON NULL,
  `body_markdown` LONGTEXT NOT NULL,
  PRIMARY KEY (`slug`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Achievement` (
  `slug` VARCHAR(191) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `date` DATE NOT NULL,
  `description` TEXT NOT NULL,
  `image` VARCHAR(191) NULL,
  `category` VARCHAR(191) NULL,
  `order_num` INTEGER NOT NULL,
  `gallery` JSON NULL,
  `image_position` VARCHAR(191) NULL,
  `image_object_position` VARCHAR(191) NULL,
  `image_fit` VARCHAR(191) NULL,
  `image_width` INTEGER NULL,
  `image_height` INTEGER NULL,
  `body_markdown` LONGTEXT NOT NULL,
  PRIMARY KEY (`slug`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `BlogPost` (
  `slug` VARCHAR(191) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `date` DATE NOT NULL,
  `description` TEXT NOT NULL,
  `author` VARCHAR(191) NOT NULL,
  `author_image` VARCHAR(191) NULL,
  `order_num` INTEGER NULL,
  `image` VARCHAR(191) NULL,
  `tags` JSON NULL,
  `source_url` VARCHAR(191) NULL,
  `read_time` VARCHAR(191) NULL,
  `image_position` VARCHAR(191) NULL,
  `image_object_position` VARCHAR(191) NULL,
  `image_fit` VARCHAR(191) NULL,
  `image_width` INTEGER NULL,
  `image_height` INTEGER NULL,
  `body_markdown` LONGTEXT NOT NULL,
  `published` BOOLEAN NOT NULL DEFAULT true,
  PRIMARY KEY (`slug`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `_prisma_migrations` (
  `id` VARCHAR(36) NOT NULL,
  `checksum` VARCHAR(64) NOT NULL,
  `finished_at` DATETIME(3) NULL,
  `migration_name` VARCHAR(255) NOT NULL,
  `logs` TEXT NULL,
  `rolled_back_at` DATETIME(3) NULL,
  `started_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` INTEGER UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;