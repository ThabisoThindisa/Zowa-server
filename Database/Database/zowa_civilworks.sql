-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 21, 2026 at 07:09 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `zowa_civilworks`
--

-- --------------------------------------------------------

--
-- Table structure for table `boqs`
--

CREATE TABLE `boqs` (
  `BOQID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `CreatedBy` int(11) DEFAULT NULL,
  `BOQTitle` varchar(200) NOT NULL,
  `BOQDescription` text DEFAULT NULL,
  `BOQStatus` varchar(50) DEFAULT 'Draft',
  `CreatedAt` datetime DEFAULT current_timestamp(),
  `UpdatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `boq_items`
--

CREATE TABLE `boq_items` (
  `BOQItemID` int(11) NOT NULL,
  `BOQID` int(11) NOT NULL,
  `ItemDescription` varchar(255) NOT NULL,
  `Unit` varchar(50) NOT NULL,
  `Quantity` decimal(12,2) NOT NULL DEFAULT 0.00,
  `Rate` decimal(18,2) NOT NULL DEFAULT 0.00,
  `Amount` decimal(19,2) GENERATED ALWAYS AS (`Quantity` * `Rate`) STORED,
  `CreatedAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `heavyvehiclerequests`
--

CREATE TABLE `heavyvehiclerequests` (
  `VehicleRequestID` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `VehicleID` int(11) DEFAULT NULL,
  `ProjectID` int(11) DEFAULT NULL,
  `VehicleType` varchar(150) NOT NULL,
  `MachineryDescription` text DEFAULT NULL,
  `Quantity` int(11) NOT NULL DEFAULT 1,
  `RatePerDay` decimal(10,2) NOT NULL DEFAULT 0.00,
  `RequestPurpose` text DEFAULT NULL,
  `WorkLocation` varchar(255) DEFAULT NULL,
  `RequiredStartDate` date DEFAULT NULL,
  `RequiredEndDate` date DEFAULT NULL,
  `RequestStatus` varchar(50) DEFAULT 'Pending',
  `RequestDate` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `heavyvehiclerequests`
--

INSERT INTO `heavyvehiclerequests` (`VehicleRequestID`, `user_id`, `VehicleID`, `ProjectID`, `VehicleType`, `MachineryDescription`, `Quantity`, `RatePerDay`, `RequestPurpose`, `WorkLocation`, `RequiredStartDate`, `RequiredEndDate`, `RequestStatus`, `RequestDate`) VALUES
(1, 3, 2, NULL, 'Bulldozer', 'Powerful bulldozer designed for land clearing, road construction, soil levelling and site preparation.', 1, 6500.00, 'Project: Contruction\nHire duration: 3 days\nNotes: Heavy-duty bulldozer for land clearing and site preparation', 'Soweto, Gauteng', '2027-02-03', '2027-03-17', 'Pending', '2026-12-20 18:47:01'),
(2, 3, 1, NULL, 'Excavator', 'Heavy-duty hydraulic excavator suitable for excavation, trenching, foundation work and earthmoving.', 2, 4500.00, 'Project: Contruction\nHire duration: 1 days\nNotes: Heavy-duty bulldozer for land clearing and site preparation', 'Soweto, Gauteng', '2027-02-03', '2027-03-17', 'Pending', '2026-12-20 18:47:01');

-- --------------------------------------------------------

--
-- Table structure for table `maintenancecosts`
--

CREATE TABLE `maintenancecosts` (
  `MaintenanceCostID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `MaintenanceType` varchar(150) NOT NULL,
  `Description` text DEFAULT NULL,
  `LabourCost` decimal(18,2) DEFAULT 0.00,
  `MaterialCost` decimal(18,2) DEFAULT 0.00,
  `EquipmentCost` decimal(18,2) DEFAULT 0.00,
  `OtherCosts` decimal(18,2) DEFAULT 0.00,
  `TotalCost` decimal(19,2) GENERATED ALWAYS AS (coalesce(`LabourCost`,0.00) + coalesce(`MaterialCost`,0.00) + coalesce(`EquipmentCost`,0.00) + coalesce(`OtherCosts`,0.00)) STORED,
  `MaintenanceDate` date DEFAULT NULL,
  `CreatedAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `projectimages`
--

CREATE TABLE `projectimages` (
  `ImageID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `ImageName` varchar(255) DEFAULT NULL,
  `ImageURL` varchar(500) NOT NULL,
  `ImageDescription` varchar(255) DEFAULT NULL,
  `UploadedAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `ProjectID` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `ProjectName` varchar(200) NOT NULL,
  `ProjectDescription` text DEFAULT NULL,
  `Location` varchar(255) DEFAULT NULL,
  `StartDate` date DEFAULT NULL,
  `EndDate` date DEFAULT NULL,
  `ProjectStatus` varchar(50) DEFAULT 'Pending',
  `Budget` decimal(18,2) DEFAULT NULL,
  `Category` varchar(100) NOT NULL,
  `CreatedAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`ProjectID`, `user_id`, `ProjectName`, `ProjectDescription`, `Location`, `StartDate`, `EndDate`, `ProjectStatus`, `Budget`, `Category`, `CreatedAt`) VALUES
(1, NULL, 'Rural Road Construction', 'Construction of rural access roads, gravel road improvements and the development of reliable transport infrastructure for surrounding communities.', 'Mookgophong, Limpopo', '2026-01-15', '2026-06-30', 'Completed', 2500000.00, 'Road Construction & Maintenance', '2026-12-19 07:39:34'),
(2, NULL, 'Polokwane Road Rehabilitation', 'Rehabilitation of damaged road surfaces, pothole repairs, resurfacing and improvements to existing municipal roads.', 'Polokwane, Limpopo', '2026-03-01', '2026-09-30', 'In Progress', 3800000.00, 'Road Construction & Maintenance', '2026-12-19 07:39:34'),
(3, NULL, 'Municipal Road Maintenance', 'Routine maintenance of municipal roads, including pothole repairs, gravel reshaping, road grading and shoulder improvements.', 'Mokopane, Limpopo', '2026-02-01', '2026-08-31', 'In Progress', 1800000.00, 'Road Construction & Maintenance', '2026-12-19 07:39:34'),
(4, NULL, 'Stormwater Drainage Phase 1', 'Installation of stormwater drainage channels, culverts and underground pipelines to improve water flow and prevent flooding.', 'Mookgophong, Limpopo', '2026-04-01', '2026-10-31', 'In Progress', 3200000.00, 'Stormwater Management', '2026-12-19 07:39:34'),
(5, NULL, 'Urban Flood Prevention Project', 'Development of stormwater management infrastructure, including drainage systems and concrete channels to minimise urban flooding.', 'Polokwane, Limpopo', '2026-05-15', '2026-12-15', 'In Progress', 4500000.00, 'Stormwater Management', '2026-12-19 07:39:34'),
(6, NULL, 'Community Drainage Improvement', 'Construction and rehabilitation of drainage infrastructure to improve rainwater collection and reduce water accumulation in residential areas.', 'Bela-Bela, Limpopo', '2026-01-20', '2026-05-30', 'Completed', 1500000.00, 'Stormwater Management', '2026-12-19 07:39:34'),
(7, NULL, 'Water Pipeline Installation', 'Installation of water distribution pipelines to improve access to reliable water supply for residential and community developments.', 'Modimolle, Limpopo', '2026-06-01', '2027-01-31', 'In Progress', 5200000.00, 'Water Infrastructure', '2026-12-19 07:39:34'),
(8, NULL, 'Municipal Water Network Upgrade', 'Upgrading of existing municipal water infrastructure, including pipeline replacements, connections and network improvements.', 'Mokopane, Limpopo', '2026-07-01', '2027-03-31', 'Planned', 6800000.00, 'Water Infrastructure', '2026-12-19 07:39:34'),
(9, NULL, 'Water Reservoir Construction', 'Construction of a water storage reservoir and associated infrastructure to improve water storage and distribution capacity.', 'Lephalale, Limpopo', '2026-08-01', '2027-06-30', 'Planned', 7500000.00, 'Water Infrastructure', '2026-12-19 07:39:34'),
(10, NULL, 'Site Preparation Works', 'Land clearing, excavation, earthworks, ground levelling and preparation of a construction site for infrastructure development.', 'Polokwane, Limpopo', '2026-02-10', '2026-04-30', 'Completed', 950000.00, 'Civil Construction', '2026-12-19 07:39:34'),
(11, NULL, 'Commercial Foundation Construction', 'Excavation and construction of reinforced concrete foundations for a commercial building development.', 'Thabazimbi, Limpopo', '2026-09-01', '2027-02-28', 'Planned', 4100000.00, 'Civil Construction', '2026-12-19 07:39:34'),
(12, NULL, 'Concrete Road Construction', 'Construction of concrete access roads, including ground preparation, reinforcement, concrete placement and finishing.', 'Burgersfort, Limpopo', '2026-10-01', '2027-04-30', 'Planned', 2900000.00, 'Road Construction & Maintenance', '2026-12-19 07:39:34');

-- --------------------------------------------------------

--
-- Table structure for table `projectservices`
--

CREATE TABLE `projectservices` (
  `ProjectServiceID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `service_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `queries`
--

CREATE TABLE `queries` (
  `query_id` int(11) NOT NULL,
  `user_name` varchar(100) NOT NULL,
  `user_email` varchar(150) NOT NULL,
  `query_subject` varchar(200) NOT NULL,
  `query_message` text NOT NULL,
  `query_status` enum('Pending','In Progress','Resolved') DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `queries`
--

INSERT INTO `queries` (`query_id`, `user_name`, `user_email`, `query_subject`, `query_message`, `query_status`, `created_at`) VALUES
(1, 'Thabiso', 'zowa@gmail.com', 'Test ', 'Test 1', 'Pending', '2026-12-19 17:41:16'),
(2, 'Thabiso Thindisa', 'thabiso@gmail.com', 'thabiso', 'thabiso', 'Pending', '2026-12-19 17:45:57'),
(3, 'aa', 'a@gmail.com', 'sss', 'sss', 'Pending', '2026-12-19 17:48:39'),
(4, 'aaa', 'ss@gmail.com', 'eee', 'ww', 'Pending', '2026-12-19 17:49:10'),
(5, 'aeee', 'ttt@gmail', 'sss', 'rrr', 'Pending', '2026-12-19 17:51:08'),
(6, 'eee', 'gdfsh@gmail', 'dsydgsu', 'wwqwq', 'Pending', '2026-12-19 17:51:44'),
(7, 'sss', 'sdsd@sghgdsd', 'dsdsds', 'wqwqw', 'Pending', '2026-12-19 17:52:52');

-- --------------------------------------------------------

--
-- Table structure for table `servicerequests`
--

CREATE TABLE `servicerequests` (
  `RequestID` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `ProjectID` int(11) DEFAULT NULL,
  `RequestTitle` varchar(200) DEFAULT NULL,
  `RequestDescription` text DEFAULT NULL,
  `RequestLocation` varchar(255) DEFAULT NULL,
  `RequestDate` datetime DEFAULT current_timestamp(),
  `RequestStatus` varchar(50) DEFAULT 'Pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `servicerequests`
--

INSERT INTO `servicerequests` (`RequestID`, `user_id`, `service_id`, `ProjectID`, `RequestTitle`, `RequestDescription`, `RequestLocation`, `RequestDate`, `RequestStatus`) VALUES
(3, 3, 3, NULL, 'Road Construction Service requests', 'Request for road construction services, including site preparation, earthworks, grading and road surfacing', 'Mookgophong, Limpopo', '2026-12-31 00:00:00', 'Pending'),
(5, 3, 2, NULL, 'Stormwater Management Request', 'Request for stormwater drainage installation, including drainage channels, culverts and water flow management.', 'Polokwane, Limpopo', '2026-12-20 00:00:00', 'Pending'),
(6, 3, 5, NULL, 'Stormwater Management Request', 'Request for stormwater drainage installation, including drainage channels, culverts and water flow management.', 'Polokwane, Limpopo', '2026-12-20 00:00:00', 'Pending'),
(7, 3, 3, NULL, 'Stormwater Management Request', 'Request for stormwater drainage installation, including drainage channels, culverts and water flow management.', 'Polokwane, Limpopo', '2026-12-20 00:00:00', 'Pending'),
(9, 3, 4, NULL, 'Mokopane mall construction', 'The complex will be located near N11 road', 'Mokopane, Limpopo', '2026-12-20 00:00:00', 'Pending');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `service_id` int(11) NOT NULL,
  `service_name` varchar(150) NOT NULL,
  `service_icon` varchar(20) DEFAULT NULL,
  `service_description` text DEFAULT NULL,
  `service_category` varchar(100) DEFAULT NULL,
  `service_image_url` varchar(500) DEFAULT NULL,
  `service_status` varchar(20) DEFAULT 'Active',
  `service_created_at` datetime DEFAULT current_timestamp(),
  `service_updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`service_id`, `service_name`, `service_icon`, `service_description`, `service_category`, `service_image_url`, `service_status`, `service_created_at`, `service_updated_at`) VALUES
(1, 'Road Construction', '👷🏽‍♂️', 'Construction of new roads, road rehabilitation and road improvements.', 'Civil Engineering', '/images/road-construction.jpg', 'Active', '2026-12-17 16:31:42', '2026-12-17 17:38:51'),
(2, 'Road Maintenance', '🛣️', 'Road repairs, grading, resurfacing and maintenance.', 'Civil Engineering', '/images/road-maintenance.jpg', 'Active', '2026-12-17 16:31:42', '2026-12-17 17:39:18'),
(3, 'Stormwater Management', '🚰', 'Stormwater drainage systems, flood control and water-flow management.', 'Infrastructure', '/images/stormwater.jpg', 'Active', '2026-12-17 16:31:42', '2026-12-17 17:39:40'),
(4, 'Water Infrastructure', '💧', 'Construction and maintenance of water pipelines and reservoirs.', 'Infrastructure', '/images/water-infrastructure.jpg', 'Active', '2026-12-17 16:31:42', '2026-12-17 17:40:03'),
(5, 'Plant and Machinery Hire', '🚚', 'Hiring of heavy construction machinery and equipment.', 'Plant Hire', '/images/plant-hire.jpg', 'Active', '2026-12-17 16:31:42', '2026-12-17 17:40:18');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `u_first_name` varchar(100) NOT NULL,
  `u_last_name` varchar(100) NOT NULL,
  `u_email` varchar(150) NOT NULL,
  `u_phone` varchar(20) DEFAULT NULL,
  `u_password_hash` varchar(255) NOT NULL,
  `u_role` varchar(30) DEFAULT 'customer',
  `u_account_status` varchar(20) DEFAULT 'active',
  `u_created_at` datetime DEFAULT current_timestamp(),
  `u_updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `u_first_name`, `u_last_name`, `u_email`, `u_phone`, `u_password_hash`, `u_role`, `u_account_status`, `u_created_at`, `u_updated_at`) VALUES
(3, 'will', 'moya', 'thindisa@gmail.com', '0712345678', '$2b$12$5T.p5SeywRxNXCS5Ntvd2.A7fU27fiA38VrMRnfOsmq6CmxXHPO3O', 'customer', 'active', '2026-12-19 22:30:15', '2026-12-19 22:30:15'),
(4, 'test', 'dec', 'dec@gmail.com', '0766547791', '$2b$12$5EzYxAPu/1KAyOmvelF1KuttzvXxAb34x7qCSh8KE8R.eTzWsIdo6', 'customer', 'active', '2026-12-21 00:08:49', '2026-12-21 00:08:49');

-- --------------------------------------------------------

--
-- Table structure for table `vehicles`
--

CREATE TABLE `vehicles` (
  `VehicleID` int(11) NOT NULL,
  `VehicleName` varchar(150) NOT NULL,
  `VehicleType` varchar(100) NOT NULL,
  `VehicleDescription` text DEFAULT NULL,
  `VehicleImage` varchar(500) DEFAULT NULL,
  `RatePerDay` decimal(10,2) NOT NULL DEFAULT 0.00,
  `VehicleQuantity` int(11) NOT NULL DEFAULT 1,
  `AvailabilityStatus` varchar(50) DEFAULT 'Available',
  `CreatedAt` datetime DEFAULT current_timestamp(),
  `UpdatedAt` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `vehicles`
--

INSERT INTO `vehicles` (`VehicleID`, `VehicleName`, `VehicleType`, `VehicleDescription`, `VehicleImage`, `RatePerDay`, `VehicleQuantity`, `AvailabilityStatus`, `CreatedAt`, `UpdatedAt`) VALUES
(1, 'CAT 320 Excavator', 'Excavator', 'Heavy-duty hydraulic excavator suitable for excavation, trenching, foundation work and earthmoving.', './images/Plant hire/excavator-action .jpg', 4500.00, 3, 'Available', '2026-12-18 14:05:59', '2026-12-19 10:21:46'),
(2, 'CAT D6 Bulldozer', 'Bulldozer', 'Powerful bulldozer designed for land clearing, road construction, soil levelling and site preparation.', './images/Plant hire/Bulldozer.png', 6500.00, 2, 'Available', '2026-12-18 14:05:59', '2026-12-18 14:32:54'),
(3, 'JCB Backhoe Loader', 'Backhoe Loader', 'Multi-purpose construction machine suitable for digging, trenching, loading and material handling.', './images/Plant hire/heavy-excavator-digging-day-light.jpg', 3800.00, 4, 'Available', '2026-12-18 14:05:59', '2026-12-18 14:37:55'),
(4, 'Bomag Road Roller', 'Road Roller', 'Compaction equipment used for compacting soil, gravel and asphalt during road construction.', './images/Plant hire/full-shot-man-construction-site.jpg', 4200.00, 2, 'Available', '2026-12-18 14:05:59', '2026-12-18 14:38:43'),
(5, 'Tipper Truck 10 Ton', 'Tipper Truck', 'Heavy-duty tipper truck for transporting sand, gravel, soil, rubble and other construction materials.', './images/Plant hire/tipper-dump-truck-isolated.jpg', 3500.00, 5, 'Available', '2026-12-18 14:05:59', '2026-12-18 14:38:49');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `boqs`
--
ALTER TABLE `boqs`
  ADD PRIMARY KEY (`BOQID`),
  ADD KEY `fk_boq_user` (`CreatedBy`),
  ADD KEY `idx_boq_project` (`ProjectID`);

--
-- Indexes for table `boq_items`
--
ALTER TABLE `boq_items`
  ADD PRIMARY KEY (`BOQItemID`),
  ADD KEY `idx_boq_items_boq` (`BOQID`);

--
-- Indexes for table `heavyvehiclerequests`
--
ALTER TABLE `heavyvehiclerequests`
  ADD PRIMARY KEY (`VehicleRequestID`),
  ADD KEY `idx_vehicle_requests_user` (`user_id`),
  ADD KEY `idx_vehicle_requests_vehicle` (`VehicleID`),
  ADD KEY `idx_vehicle_requests_project` (`ProjectID`);

--
-- Indexes for table `maintenancecosts`
--
ALTER TABLE `maintenancecosts`
  ADD PRIMARY KEY (`MaintenanceCostID`),
  ADD KEY `idx_maintenance_project` (`ProjectID`);

--
-- Indexes for table `projectimages`
--
ALTER TABLE `projectimages`
  ADD PRIMARY KEY (`ImageID`),
  ADD KEY `idx_project_images` (`ProjectID`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`ProjectID`),
  ADD KEY `idx_projects_user` (`user_id`),
  ADD KEY `idx_projects_category` (`Category`);

--
-- Indexes for table `projectservices`
--
ALTER TABLE `projectservices`
  ADD PRIMARY KEY (`ProjectServiceID`),
  ADD UNIQUE KEY `uq_project_service` (`ProjectID`,`service_id`),
  ADD KEY `fk_project_services_service` (`service_id`);

--
-- Indexes for table `queries`
--
ALTER TABLE `queries`
  ADD PRIMARY KEY (`query_id`);

--
-- Indexes for table `servicerequests`
--
ALTER TABLE `servicerequests`
  ADD PRIMARY KEY (`RequestID`),
  ADD KEY `idx_service_requests_user` (`user_id`),
  ADD KEY `idx_service_requests_service` (`service_id`),
  ADD KEY `idx_service_requests_project` (`ProjectID`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`service_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `u_email` (`u_email`);

--
-- Indexes for table `vehicles`
--
ALTER TABLE `vehicles`
  ADD PRIMARY KEY (`VehicleID`),
  ADD KEY `idx_vehicle_status` (`AvailabilityStatus`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `boqs`
--
ALTER TABLE `boqs`
  MODIFY `BOQID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `boq_items`
--
ALTER TABLE `boq_items`
  MODIFY `BOQItemID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `heavyvehiclerequests`
--
ALTER TABLE `heavyvehiclerequests`
  MODIFY `VehicleRequestID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `maintenancecosts`
--
ALTER TABLE `maintenancecosts`
  MODIFY `MaintenanceCostID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `projectimages`
--
ALTER TABLE `projectimages`
  MODIFY `ImageID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `ProjectID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `projectservices`
--
ALTER TABLE `projectservices`
  MODIFY `ProjectServiceID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `queries`
--
ALTER TABLE `queries`
  MODIFY `query_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `servicerequests`
--
ALTER TABLE `servicerequests`
  MODIFY `RequestID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `service_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `vehicles`
--
ALTER TABLE `vehicles`
  MODIFY `VehicleID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `boqs`
--
ALTER TABLE `boqs`
  ADD CONSTRAINT `fk_boq_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_boq_user` FOREIGN KEY (`CreatedBy`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `boq_items`
--
ALTER TABLE `boq_items`
  ADD CONSTRAINT `fk_boq_items_boq` FOREIGN KEY (`BOQID`) REFERENCES `boqs` (`BOQID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `heavyvehiclerequests`
--
ALTER TABLE `heavyvehiclerequests`
  ADD CONSTRAINT `fk_heavy_vehicle_inventory` FOREIGN KEY (`VehicleID`) REFERENCES `vehicles` (`VehicleID`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_heavy_vehicle_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_heavy_vehicle_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;

--
-- Constraints for table `maintenancecosts`
--
ALTER TABLE `maintenancecosts`
  ADD CONSTRAINT `fk_maintenance_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `projectimages`
--
ALTER TABLE `projectimages`
  ADD CONSTRAINT `fk_project_images_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `projects`
--
ALTER TABLE `projects`
  ADD CONSTRAINT `fk_projects_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `projectservices`
--
ALTER TABLE `projectservices`
  ADD CONSTRAINT `fk_project_services_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_project_services_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON UPDATE CASCADE;

--
-- Constraints for table `servicerequests`
--
ALTER TABLE `servicerequests`
  ADD CONSTRAINT `fk_service_requests_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_service_requests_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_service_requests_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
