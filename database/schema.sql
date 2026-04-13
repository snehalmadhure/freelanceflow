-- =====================================================
-- FreelanceFlow Database Schema
-- MySQL 8.0
-- =====================================================

CREATE DATABASE IF NOT EXISTS freelanceflow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE freelanceflow;

-- =====================================================
-- USERS (unified auth table)
-- =====================================================
CREATE TABLE Users (
  UserID       INT AUTO_INCREMENT PRIMARY KEY,
  Email        VARCHAR(255) UNIQUE NOT NULL,
  PasswordHash VARCHAR(255) NOT NULL,
  Role         ENUM('host', 'client', 'freelancer') NOT NULL,
  IsActive     BOOLEAN DEFAULT TRUE,
  CreatedAt    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UpdatedAt    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- CLIENT PROFILES
-- =====================================================
CREATE TABLE Clients (
  ClientID    INT AUTO_INCREMENT PRIMARY KEY,
  UserID      INT NOT NULL,
  FullName    VARCHAR(255),
  CompanyName VARCHAR(255),
  Phone       VARCHAR(20),
  Address     TEXT,
  City        VARCHAR(100),
  Country     VARCHAR(100),
  ProfilePic  VARCHAR(500),
  CreatedAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- =====================================================
-- FREELANCER PROFILES
-- =====================================================
CREATE TABLE Freelancers (
  FreelancerID   INT AUTO_INCREMENT PRIMARY KEY,
  UserID         INT NOT NULL,
  FirstName      VARCHAR(100),
  LastName       VARCHAR(100),
  Phone          VARCHAR(20),
  SkillSet       TEXT,
  HourlyRate     DECIMAL(10,2) DEFAULT 0.00,
  PaymentMethod  ENUM('bank', 'paypal', 'upi', 'crypto') DEFAULT 'bank',
  Status         ENUM('available', 'busy', 'unavailable') DEFAULT 'available',
  Bio            TEXT,
  PortfolioURL   VARCHAR(500),
  ProfilePic     VARCHAR(500),
  JoinDate       DATE,
  AverageRating  DECIMAL(3,2) DEFAULT 0.00,
  TotalEarnings  DECIMAL(12,2) DEFAULT 0.00,
  CreatedAt      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- =====================================================
-- CATEGORIES
-- =====================================================
CREATE TABLE Categories (
  CategoryID INT AUTO_INCREMENT PRIMARY KEY,
  Name       VARCHAR(100) NOT NULL,
  Icon       VARCHAR(100),
  CreatedAt  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- PROJECTS
-- =====================================================
CREATE TABLE Projects (
  ProjectID     INT AUTO_INCREMENT PRIMARY KEY,
  ClientID      INT NOT NULL,
  FreelancerID  INT,
  CategoryID    INT,
  ProjectTitle  VARCHAR(255) NOT NULL,
  Description   TEXT,
  TotalBudget   DECIMAL(12,2) DEFAULT 0.00,
  ProjectStatus ENUM('draft','open','in_progress','under_review','completed','cancelled') DEFAULT 'draft',
  StartDate     DATE,
  EndDate       DATE,
  CreatedAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UpdatedAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (ClientID)     REFERENCES Clients(ClientID) ON DELETE CASCADE,
  FOREIGN KEY (FreelancerID) REFERENCES Freelancers(FreelancerID) ON DELETE SET NULL,
  FOREIGN KEY (CategoryID)   REFERENCES Categories(CategoryID) ON DELETE SET NULL
);

-- =====================================================
-- TASKS
-- =====================================================
CREATE TABLE Tasks (
  TaskID        INT AUTO_INCREMENT PRIMARY KEY,
  ProjectID     INT NOT NULL,
  AssignedTo    INT,
  TaskTitle     VARCHAR(255) NOT NULL,
  Description   TEXT,
  Deadline      DATE,
  Priority      ENUM('low','medium','high','urgent') DEFAULT 'medium',
  TaskStatus    ENUM('pending_acceptance','accepted','rejected','in_progress','submitted','approved','revision_requested') DEFAULT 'pending_acceptance',
  AttachmentURL VARCHAR(500),
  EstimatedHours DECIMAL(5,2) DEFAULT 0.00,
  CreatedAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UpdatedAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (ProjectID)  REFERENCES Projects(ProjectID) ON DELETE CASCADE,
  FOREIGN KEY (AssignedTo) REFERENCES Freelancers(FreelancerID) ON DELETE SET NULL
);

-- =====================================================
-- TASK ACCEPTANCE LOG
-- =====================================================
CREATE TABLE TaskAcceptance (
  AcceptanceID INT AUTO_INCREMENT PRIMARY KEY,
  TaskID       INT NOT NULL,
  FreelancerID INT NOT NULL,
  Action       ENUM('accepted','rejected') NOT NULL,
  Message      TEXT,
  ActionAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (TaskID)       REFERENCES Tasks(TaskID) ON DELETE CASCADE,
  FOREIGN KEY (FreelancerID) REFERENCES Freelancers(FreelancerID) ON DELETE CASCADE
);

-- =====================================================
-- TIME LOGS
-- =====================================================
CREATE TABLE TimeLogs (
  TimeLogID    INT AUTO_INCREMENT PRIMARY KEY,
  TaskID       INT NOT NULL,
  FreelancerID INT NOT NULL,
  WorkDate     DATE NOT NULL,
  HoursWorked  DECIMAL(5,2) NOT NULL,
  Notes        TEXT,
  LoggedAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (TaskID)       REFERENCES Tasks(TaskID) ON DELETE CASCADE,
  FOREIGN KEY (FreelancerID) REFERENCES Freelancers(FreelancerID) ON DELETE CASCADE
);

-- =====================================================
-- DELIVERABLES
-- =====================================================
CREATE TABLE Deliverables (
  DeliverableID  INT AUTO_INCREMENT PRIMARY KEY,
  TaskID         INT NOT NULL,
  FreelancerID   INT NOT NULL,
  FileURL        VARCHAR(500),
  FileName       VARCHAR(255),
  Notes          TEXT,
  SubmittedAt    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ReviewStatus   ENUM('pending','approved','revision_requested') DEFAULT 'pending',
  ClientFeedback TEXT,
  ReviewedAt     TIMESTAMP,
  FOREIGN KEY (TaskID)       REFERENCES Tasks(TaskID) ON DELETE CASCADE,
  FOREIGN KEY (FreelancerID) REFERENCES Freelancers(FreelancerID) ON DELETE CASCADE
);

-- =====================================================
-- INVOICES
-- =====================================================
CREATE TABLE Invoices (
  InvoiceID     INT AUTO_INCREMENT PRIMARY KEY,
  InvoiceNumber VARCHAR(50) UNIQUE,
  ClientID      INT NOT NULL,
  FreelancerID  INT NOT NULL,
  ProjectID     INT NOT NULL,
  InvoiceDate   DATE NOT NULL,
  DueDate       DATE,
  SubTotal      DECIMAL(12,2) DEFAULT 0.00,
  PlatformFee   DECIMAL(12,2) DEFAULT 0.00,
  InvoiceAmount DECIMAL(12,2) NOT NULL,
  InvoiceStatus ENUM('draft','sent','paid','overdue','cancelled') DEFAULT 'draft',
  Notes         TEXT,
  CreatedAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ClientID)     REFERENCES Clients(ClientID) ON DELETE CASCADE,
  FOREIGN KEY (FreelancerID) REFERENCES Freelancers(FreelancerID) ON DELETE CASCADE,
  FOREIGN KEY (ProjectID)    REFERENCES Projects(ProjectID) ON DELETE CASCADE
);

-- =====================================================
-- PAYMENTS
-- =====================================================
CREATE TABLE Payments (
  PaymentID          INT AUTO_INCREMENT PRIMARY KEY,
  InvoiceID          INT NOT NULL,
  PaymentDate        DATETIME,
  AmountPaid         DECIMAL(12,2) NOT NULL,
  PaymentMode        ENUM('card','bank_transfer','upi','paypal','wallet') DEFAULT 'card',
  PaymentStatus      ENUM('pending','completed','failed','refunded') DEFAULT 'pending',
  TransactionRef     VARCHAR(255),
  RazorpayOrderID    VARCHAR(255),
  RazorpayPaymentID  VARCHAR(255),
  PlatformFee        DECIMAL(10,2) DEFAULT 0.00,
  FreelancerEarning  DECIMAL(10,2) DEFAULT 0.00,
  CreatedAt          TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (InvoiceID) REFERENCES Invoices(InvoiceID) ON DELETE CASCADE
);

-- =====================================================
-- REVIEWS
-- =====================================================
CREATE TABLE Reviews (
  ReviewID     INT AUTO_INCREMENT PRIMARY KEY,
  ProjectID    INT NOT NULL,
  ClientID     INT NOT NULL,
  FreelancerID INT NOT NULL,
  Rating       INT NOT NULL CHECK (Rating BETWEEN 1 AND 5),
  Comment      TEXT,
  CreatedAt    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ProjectID)    REFERENCES Projects(ProjectID) ON DELETE CASCADE,
  FOREIGN KEY (ClientID)     REFERENCES Clients(ClientID) ON DELETE CASCADE,
  FOREIGN KEY (FreelancerID) REFERENCES Freelancers(FreelancerID) ON DELETE CASCADE
);

-- =====================================================
-- NOTIFICATIONS
-- =====================================================
CREATE TABLE Notifications (
  NotifID   INT AUTO_INCREMENT PRIMARY KEY,
  UserID    INT NOT NULL,
  Title     VARCHAR(255) NOT NULL,
  Message   TEXT,
  IsRead    BOOLEAN DEFAULT FALSE,
  Type      ENUM('task_assigned','task_accepted','task_rejected','deliverable_submitted','revision_requested','work_approved','payment','review','system') NOT NULL,
  RefID     INT,
  RefType   VARCHAR(50),
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- =====================================================
-- DISPUTES
-- =====================================================
CREATE TABLE Disputes (
  DisputeID  INT AUTO_INCREMENT PRIMARY KEY,
  ProjectID  INT NOT NULL,
  RaisedBy   INT NOT NULL,
  Reason     TEXT NOT NULL,
  Status     ENUM('open','under_review','resolved','closed') DEFAULT 'open',
  Resolution TEXT,
  ResolvedBy INT,
  CreatedAt  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ResolvedAt TIMESTAMP,
  FOREIGN KEY (ProjectID)  REFERENCES Projects(ProjectID) ON DELETE CASCADE,
  FOREIGN KEY (RaisedBy)   REFERENCES Users(UserID) ON DELETE CASCADE,
  FOREIGN KEY (ResolvedBy) REFERENCES Users(UserID) ON DELETE SET NULL
);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================
CREATE INDEX idx_tasks_project     ON Tasks(ProjectID);
CREATE INDEX idx_tasks_assigned    ON Tasks(AssignedTo);
CREATE INDEX idx_tasks_status      ON Tasks(TaskStatus);
CREATE INDEX idx_projects_client   ON Projects(ClientID);
CREATE INDEX idx_projects_status   ON Projects(ProjectStatus);
CREATE INDEX idx_notif_user        ON Notifications(UserID, IsRead);
CREATE INDEX idx_invoices_client   ON Invoices(ClientID);
CREATE INDEX idx_invoices_status   ON Invoices(InvoiceStatus);
CREATE INDEX idx_timelogs_task     ON TimeLogs(TaskID);
CREATE INDEX idx_timelogs_freelancer ON TimeLogs(FreelancerID);
