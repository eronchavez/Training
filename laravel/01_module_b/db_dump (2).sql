-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 10, 2026 at 06:28 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `01_module_b`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `companies`
--

CREATE TABLE `companies` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(45) NOT NULL,
  `address` text NOT NULL,
  `telephone` int(11) NOT NULL,
  `email` varchar(45) NOT NULL,
  `is_active` smallint(6) NOT NULL,
  `owner_id` bigint(20) UNSIGNED DEFAULT NULL,
  `contact_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `companies`
--

INSERT INTO `companies` (`id`, `name`, `address`, `telephone`, `email`, `is_active`, `owner_id`, `contact_id`) VALUES
(1, 'Innovateurs Tech SARL', '123 Boulevard du Silicon 75001 Paris', 33, 'info@innovateurstech.fr', 0, 1, 1),
(2, 'Solutions Vertes SAS', '456 Parc Ã‰co 69002 Lyon', 33, 'contact@solutionsvertes.fr', 0, 2, 2),
(3, 'Designs Urbains SARL', '789 Avenue MÃ©tropolitaine 13001 Marseille', 33, 'support@designsurbains.fr', 0, 3, 3),
(4, 'Cuisine Innovante SARL', '22 Rue de la Cuisine 75005 Paris', 33, 'info@cuisineinnovante.fr', 0, 4, 4),
(5, 'Ã‰nergies Renouvelables SAS', '15 Chemin Vert 31000 Toulouse', 33, 'contact@energiesrenouvelables.fr', 0, 5, 5),
(6, 'Technologie AvancÃ©e SARL', '9 Rue de la Science 59800 Lille', 33, 'support@technologieavancee.fr', 0, 6, 6),
(7, 'Artisanat Moderne SAS', '28 Avenue de l\'Artisanat 67000 Strasbourg', 33, 'info@artisanatmoderne.fr', 0, 7, 7);

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

CREATE TABLE `contacts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(45) NOT NULL,
  `number` varchar(45) NOT NULL,
  `email` varchar(45) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `name`, `number`, `email`) VALUES
(1, 'Bob Martin', '+33 6 98 76 54 32', 'bob.martin@innovateurstech.fr'),
(2, 'Tom Dubois', '+33 6 87 65 43 21', 'tom.dubois@solutionsvertes.fr'),
(3, 'Emily Moreau', '+33 6 54 32 10 98', 'emily.moreau@designsurbains.fr'),
(4, 'Chloe Dubois', '+33 6 55 44 33 22', 'chloe.dubois@cuisineinnovante.fr'),
(5, 'Paul Leroy', '+33 6 66 77 88 99', 'paul.leroy@energiesrenouvelables.fr'),
(6, 'Isabelle Thomas', '+33 6 44 55 66 77', 'isabelle.thomas@technologieavancee.fr'),
(7, 'Julien Rousseau', '+33 6 77 66 55 44', 'julien.rousseau@artisanatmoderne.fr');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `owners`
--

CREATE TABLE `owners` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(45) NOT NULL,
  `number` varchar(45) NOT NULL,
  `email` varchar(45) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `owners`
--

INSERT INTO `owners` (`id`, `name`, `number`, `email`) VALUES
(1, 'Alice Dupont', '+33 6 12 34 56 78', 'alice.dupont@innovateurstech.fr'),
(2, 'Sarah Lefevre', '+33 6 23 45 67 89', 'sarah.lefevre@solutionsvertes.fr'),
(3, 'Michael Petit', '+33 6 34 56 78 90', 'michael.petit@designsurbains.fr'),
(4, 'Jean Martin', '+33 6 11 22 33 44', 'jean.martin@cuisineinnovante.fr'),
(5, 'Louise Garnier', '+33 6 77 88 99 00', 'louise.garnier@energiesrenouvelables.fr'),
(6, 'Luc Bernard', '+33 6 33 44 55 66', 'luc.bernard@technologieavancee.fr'),
(7, 'Emma Morel', '+33 6 22 33 44 55', 'emma.morel@artisanatmoderne.fr');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(45) NOT NULL,
  `french_name` varchar(45) NOT NULL,
  `gtin` varchar(14) NOT NULL,
  `description` text NOT NULL,
  `french_description` varchar(45) NOT NULL,
  `brand` varchar(45) NOT NULL,
  `category` varchar(45) NOT NULL,
  `country` varchar(45) NOT NULL,
  `gross_weight` varchar(45) NOT NULL,
  `net_weight` varchar(45) NOT NULL,
  `weight_unit` varchar(45) NOT NULL,
  `hidden` smallint(6) NOT NULL,
  `company_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `french_name`, `gtin`, `description`, `french_description`, `brand`, `category`, `country`, `gross_weight`, `net_weight`, `weight_unit`, `hidden`, `company_id`) VALUES
(1, 'French Herb and Lemon Infused Olive Oil', 'Huile d\'olive infusÃ©e aux herbes et au citro', '37900123458228', 'Add a touch of freshness to your dishes with our French herb and lemon infused olive oil, featuring a blend of fragrant herbs and citrus.', 'Ajoutez une touche de fraÃ®cheur Ã  vos plats', 'Huiles de France', 'Food', 'France', '0.5', '0.4', 'g', 0, NULL),
(2, 'Artisanal French Quiche Lorraine Tartlets', 'Tartelettes de quiche lorraine artisanale fra', '37900123458345', 'Indulge in the rich flavors of France with our artisanal quiche Lorraine tartlets, featuring a blend of creamy eggs and cheese.', 'Laissez-vous tenter par les riches saveurs de', 'PÃ¢tisseries Artisanales', 'Food', 'France', '1.2', '0.8', 'g', 0, NULL),
(3, 'French Lavender and Honey Body Scrub', 'Exfoliant corporel Ã  la lavande et au miel f', '37900123458462', 'Exfoliate your skin with our French lavender and honey body scrub, featuring a soothing blend of fragrant herbs and citrus.', 'Exfoliez votre peau avec notre gommage corpor', 'Soins Corporels de France', 'Food', 'France', '0.6', '0.5', 'g', 0, NULL),
(4, 'French Apple and Cinnamon Crumble Mix', 'MÃ©lange de crumble aux pommes et au cannelle', '37900123458579', 'Warm up with our French apple and cinnamon crumble mix, featuring a blend of fresh spices perfect for a comforting dessert.', 'RÃ©chauffez-vous avec notre mÃ©lange de crumb', 'DessertÃ¨s de France', 'Food', 'France', '0.8', '0.6', 'g', 0, NULL),
(5, 'Artisanal French Creamy Garlic Dip', 'MÃ©lange de dip aux aromes et Ã  la crÃ¨me fr', '37900123458696', 'Savor the rich flavors of France with our artisanal creamy garlic dip, featuring a blend of fresh herbs and spices.', 'Savourez les riches saveurs de la France avec', 'Fromages Artisanales', 'Food', 'France', '0.6', '0.5', 'g', 0, NULL),
(6, 'French Berry Jam', 'Confiture de fruits rouges franÃ§ais', '37900123458713', 'Enjoy the sweetness of France with our French berry jam, featuring a blend of juicy fruits.', 'ApprÃ©ciez la douceur de la France avec notre', 'Jams de France', 'Food', 'France', '0.7', '0.55', 'g', 0, NULL),
(7, 'Artisanal French Feta Cheese', 'Fromage feta artisanale franÃ§ais', '37900123458830', 'Savor the rich flavors of Greece in France with our artisanal feta cheese, featuring a blend of creamy milk and herbs.', 'Savourez les riches saveurs de la GrÃ¨ce en F', 'Fromages Artisanales', 'Food', 'France', '1', '0.85', 'g', 0, NULL),
(8, 'French Herb and Garlic Sausages', 'Saucisses aux herbes et Ã  l\'ail franÃ§ais', '37900123458947', 'Indulge in the rich flavors of France with our French herb and garlic sausages, featuring a blend of fragrant herbs and spices.', 'Laissez-vous tenter par les riches saveurs de', 'Charcuterie de France', 'Food', 'France', '1.2', '0.9', 'g', 0, NULL),
(9, 'French Apple Tart', 'Tarte tatin aux pommes franÃ§aise', '37900123459064', 'Enjoy the sweetness of France with our French apple tart, featuring a blend of juicy fruits and creamy pastry.', 'Savourez la douceur de la France avec notre t', 'PÃ¢tisseries Artisanales', 'Food', 'France', '1', '0.85', 'g', 0, NULL),
(10, 'Artisanal French Cream Cheese', 'Fromage Ã  la crÃ¨me artisanale franÃ§ais', '37900123459171', 'Savor the rich flavors of France with our artisanal cream cheese, featuring a blend of creamy milk and herbs.', 'Savourez les riches saveurs de la France avec', 'Fromages Artisanales', 'Food', 'France', '0.6', '0.5', 'g', 0, NULL),
(11, 'French Herb and Lemon Marmalade', 'Marmelade aux herbes et au citron franÃ§ais', '37900123459288', 'Enjoy the sweetness of France with our French herb and lemon marmalade, featuring a blend of fragrant herbs and citrus.', 'Savourez la douceur de la France avec notre m', 'Jams de France', 'Food', 'France', '0.7', '0.55', 'g', 0, NULL),
(12, 'Artisanal French Goat Cheese', 'Fromage chÃ¨vre artisanale franÃ§ais', '37900123459395', 'Savor the rich flavors of France with our artisanal goat cheese, featuring a blend of creamy milk and herbs.', 'Savourez les riches saveurs de la France avec', 'Fromages Artisanales', 'Food', 'France', '1', '0.85', 'g', 0, NULL),
(13, 'French Apple Cider', 'Cidre aux pommes franÃ§ais', '37900123459412', 'Enjoy the sweetness of France with our French apple cider, featuring a blend of juicy fruits and spices.', 'Savourez la douceur de la France avec notre c', 'Bieres de France', 'Food', 'France', '0.8', '0.6', 'g', 0, NULL),
(14, 'Artisanal French Creamy Cheese Dip', 'MÃ©lange de dip Ã  la crÃ¨me franÃ§aise', '37900123459529', 'Savor the rich flavors of France with our artisanal creamy cheese dip, featuring a blend of fresh herbs and spices.', 'Savourez les riches saveurs de la France avec', 'Fromages Artisanales', 'Food', 'France', '0.6', '0.5', 'g', 0, NULL),
(15, 'French Herb and Garlic Sauce', 'Sauce aux herbes et Ã  l\'ail franÃ§aise', '37900123459646', 'Enjoy the richness of France with our French herb and garlic sauce, featuring a blend of fragrant herbs and spices.', 'Savourez la richesse de la France avec notre ', 'Charcuterie de France', 'Food', 'France', '1', '0.85', 'g', 0, NULL),
(16, 'Artisanal French Cream Cheese Spread', 'Fromage Ã  la crÃ¨me artisanale franÃ§aise po', '37900123459763', 'Savor the rich flavors of France with our artisanal cream cheese spread, featuring a blend of creamy milk and herbs.', 'Savourez les riches saveurs de la France avec', 'Fromages Artisanales', 'Food', 'France', '0.6', '0.5', 'g', 0, NULL),
(17, 'French Apple Compote', 'Compote de pommes franÃ§aise', '37900123459870', 'Enjoy the sweetness of France with our French apple compote, featuring a blend of juicy fruits and spices.', 'Savourez la douceur de la France avec notre c', 'DessertÃ¨s de France', 'Food', 'France', '0.7', '0.55', 'g', 0, NULL),
(18, 'Eco-Friendly Reusable Water Bottle', 'Bouteille d\'eau rÃ©utilisable et Ã©cologique', '37900234567890', 'Stay hydrated and reduce plastic waste with our eco-friendly reusable water bottle, featuring a BPA-free design.', 'Restez hydratÃ© et rÃ©duisez les dÃ©chets pla', 'HydroFlow', 'Eco-Friendly', 'USA', '0.3', '0.2', 'g', 0, NULL),
(19, 'Artisanal Handmade Soap Set', 'Ensemble de savons artisanaux faits Ã  la mai', '37900234567907', 'Nourish your skin with our artisanal handmade soap set, featuring a blend of natural ingredients and essential oils.', 'Nourrissez votre peau avec notre ensemble de ', 'Purezza', 'Handmade', 'Italy', '0.6', '0.5', 'g', 0, NULL),
(20, 'French Luxury Candles Set', 'Ensemble de bougies de luxe franÃ§aises', '37900234568024', 'Illuminate your space with our French luxury candles set, featuring a collection of scented candles in elegant packaging.', 'Illuminez votre espace avec notre coffret de ', 'Cierges de France', 'Luxury', 'France', '1', '0.85', 'g', 0, NULL),
(21, 'Eco-Friendly Bamboo Toothbrush Set', 'Ensemble de brosses Ã  dents en bambou Ã©colo', '37900234568141', 'Brush your teeth and reduce waste with our eco-friendly bamboo toothbrush set, featuring a set of biodegradable toothbrushes and replaceable heads.', 'Brossez-vous les dents et rÃ©duisez les dÃ©ch', 'Teeth & Smile', 'Eco-Friendly', 'Indonesia', '0.2', '0.1', 'g', 0, NULL),
(22, 'Artisanal Handmade Jewelry Box', 'Coffret Ã  bijoux artisanal fait Ã  la main', '37900234568258', 'Store your treasured jewelry in style with our artisanal handmade jewelry box, featuring a beautifully crafted wooden design.', 'Rangez vos prÃ©cieux bijoux avec style grÃ¢ce', 'JewelBox', 'Handmade', 'Mexico', '0.5', '0.4', 'g', 0, NULL),
(23, 'Luxury Essential Oil Diffuser', 'Diffuseur d\'huiles essentielles de luxe', '37900234568375', 'Pamper yourself with the scent of luxury essential oils using our luxury essential oil diffuser, featuring a stylish and modern design.', 'Faites-vous plaisir avec le parfum des huiles', 'Aromaflo', 'Luxury', 'Australia', '1', '0.85', 'g', 0, NULL),
(24, 'Eco-Friendly Reusable Shopping Bag Set', 'Ensemble de sacs de courses rÃ©utilisables et', '37900234568492', 'Reduce plastic waste and go green with our eco-friendly reusable shopping bag set, featuring a set of durable cotton bags and recycled material handles.', 'RÃ©duisez les dÃ©chets plastiques et passez a', 'GreenEarth', 'Eco-Friendly', 'UK', '0.5', '0.4', 'g', 0, NULL),
(25, 'Artisanal Handmade Home Fragrance Spray', 'Spray de parfum d\'ambiance artisanal fait Ã  ', '37900234568509', 'Freshen up your home with our artisanal handmade home fragrance spray, featuring a blend of natural ingredients and essential oils.', 'RafraÃ®chissez votre maison avec notre spray ', 'Purezza', 'Handmade', 'Italy', '0.2', '0.1', 'g', 0, NULL),
(26, 'French Luxury Aromatherapy Set', 'Ensemble d\'aromathÃ©rapie de luxe franÃ§ais', '37900234568626', 'Pamper yourself with the scent of luxury aromatherapy using our French luxury aromatherapy set, featuring a collection of scented candles and essential oils.', 'Faites-vous plaisir avec le parfum de l\'aroma', 'Cierges de France', 'Luxury', 'France', '1', '0.85', 'g', 0, NULL),
(27, 'Eco-Friendly Reusable Lunch Box Set', 'Ensemble de boÃ®tes Ã  lunch rÃ©utilisables e', '37900234568733', 'Pack your lunch in style and reduce waste with our eco-friendly reusable lunch box set, featuring a set of durable cotton bags and recycled material handles.', 'Emballez votre dÃ©jeuner avec style et rÃ©dui', 'GreenEarth', 'Eco-Friendly', 'UK', '0.5', '0.4', 'g', 0, NULL),
(28, 'Artisanal Handmade Stationery Set', 'Ensemble de papeterie artisanale faite Ã  la ', '37900234568850', 'Stay organized and creative with our artisanal handmade stationery set, featuring a collection of handmade notebooks, pens, and pencils.', 'Restez organisÃ© et crÃ©atif avec notre ensem', 'PaperCraft', 'Handmade', 'USA', '0.3', '0.2', 'g', 0, NULL),
(29, 'Luxury Wall Art Print Set', 'Ensemble d\'impressions murales de luxe', '37900234568967', 'Add some style to your walls with our luxury wall art print set, featuring a collection of high-quality prints from around the world.', 'Ajoutez du style Ã  vos murs avec notre ensem', 'ArtScene', 'Luxury', 'Canada', '1', '0.85', 'g', 0, NULL),
(30, 'Eco-Friendly Reusable Phone Case Set', 'Ensemble de coques de tÃ©lÃ©phone rÃ©utilisab', '37900234569084', 'Protect your phone and reduce waste with our eco-friendly reusable phone case set, featuring a set of durable cotton cases and recycled material inserts.', 'ProtÃ©gez votre tÃ©lÃ©phone et rÃ©duisez les ', 'GreenEarth', 'Eco-Friendly', 'UK', '0.5', '0.4', 'g', 0, NULL),
(31, 'Artisanal Handmade Bookmarks Set', 'Ensemble de marque-pages artisanaux faits Ã  ', '37900234569101', 'Mark your favorite pages in style with our artisanal handmade bookmarks set, featuring a collection of handmade bookmarks and book lights.', 'Marquez vos pages prÃ©fÃ©rÃ©es avec style ave', 'PageTurner', 'Handmade', 'Mexico', '0.2', '0.1', 'g', 0, NULL),
(32, 'French Luxury Desk Accessory Set', 'Ensemble d\'accessoires de bureau de luxe fran', '37900234569218', 'Elevate your workspace with our French luxury desk accessory set, featuring a collection of scented candles, essential oils, and handmade stationery.', 'AmÃ©liorez votre espace de travail avec notre', 'Cierges de France', 'Luxury', 'France', '1', '0.85', 'g', 0, NULL),
(33, 'Eco-Friendly Reusable Travel Bag Set', 'Ensemble de sacs de voyage rÃ©utilisables et ', '37900234569335', 'Travel in style and reduce waste with our eco-friendly reusable travel bag set, featuring a set of durable cotton bags and recycled material handles.', 'Voyagez avec style et rÃ©duisez les dÃ©chets ', 'GreenEarth', 'Eco-Friendly', 'UK', '0.5', '0.4', 'g', 0, NULL),
(34, 'Artisanal Handmade Wall Hanging Set', 'Ensemble de tentures murales artisanales fait', '37900234569452', 'Add some handmade charm to your walls with our artisanal handmade wall hanging set, featuring a collection of hand-painted ceramics and natural fibers.', 'Ajoutez un peu de charme artisanal Ã  vos mur', 'WallDecor', 'Handmade', 'Italy', '1', '0.85', 'g', 0, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'adminexample@gmail.com', NULL, '$2y$12$c2.dWZHqc3h4JjgltrpfsOxx80kMDFZQyE.G31ipj7T6ufvGNYSgW', NULL, NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `companies`
--
ALTER TABLE `companies`
  ADD PRIMARY KEY (`id`),
  ADD KEY `contact_id` (`contact_id`),
  ADD KEY `owner_id` (`owner_id`);

--
-- Indexes for table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `owners`
--
ALTER TABLE `owners`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `gtin` (`gtin`),
  ADD KEY `company_id` (`company_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `companies`
--
ALTER TABLE `companies`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `owners`
--
ALTER TABLE `owners`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `companies`
--
ALTER TABLE `companies`
  ADD CONSTRAINT `companies_ibfk_1` FOREIGN KEY (`contact_id`) REFERENCES `contacts` (`id`),
  ADD CONSTRAINT `companies_ibfk_2` FOREIGN KEY (`owner_id`) REFERENCES `owners` (`id`);

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
