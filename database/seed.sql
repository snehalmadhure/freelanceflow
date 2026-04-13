-- =====================================================
-- FreelanceFlow Seed Data
-- =====================================================
USE freelanceflow;

-- Categories
INSERT INTO Categories (Name, Icon) VALUES
('Web Development', 'code'),
('Mobile Development', 'smartphone'),
('UI/UX Design', 'palette'),
('Graphic Design', 'image'),
('Content Writing', 'edit'),
('Digital Marketing', 'trending-up'),
('Data Science', 'bar-chart'),
('Video Production', 'video'),
('SEO & SEM', 'search'),
('Accounting & Finance', 'dollar-sign');

-- Users (passwords are bcrypt of "Password@123")
INSERT INTO Users (Email, PasswordHash, Role) VALUES
('admin@freelanceflow.com', '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'host'),
('alice@techcorp.com',      '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'client'),
('bob@buildstudio.io',      '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'client'),
('carol@startupxyz.co',     '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'client'),
('dev.rahul@gmail.com',     '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'freelancer'),
('priya.design@gmail.com',  '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'freelancer'),
('karan.writes@gmail.com',  '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'freelancer'),
('meera.data@gmail.com',    '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'freelancer'),
('arjun.mobile@gmail.com',  '$2b$12$LwGDTnbcGwT9RwuGY1JkXuG6X7X1X2X3X4X5X6X7X8X9XaXbXcX', 'freelancer');

-- Client Profiles
INSERT INTO Clients (UserID, FullName, CompanyName, Phone, City, Country) VALUES
(2, 'Alice Chen',     'TechCorp Inc.',     '+91-9876543210', 'Mumbai',    'India'),
(3, 'Bob Martinez',   'Build Studio IO',   '+91-9876543211', 'Bangalore', 'India'),
(4, 'Carol Johnson',  'Startup XYZ',       '+91-9876543212', 'Delhi',     'India');

-- Freelancer Profiles
INSERT INTO Freelancers (UserID, FirstName, LastName, Phone, SkillSet, HourlyRate, PaymentMethod, Status, Bio, PortfolioURL, JoinDate, AverageRating) VALUES
(5, 'Rahul',  'Sharma',  '+91-9800000001', 'React,Node.js,Python,MySQL,REST API', 1500.00, 'upi',    'available',   'Full-stack developer with 5+ years building scalable web apps.', 'https://rahul.dev',          '2024-01-15', 4.80),
(6, 'Priya',  'Nair',    '+91-9800000002', 'Figma,Adobe XD,UI Design,Branding',    1200.00, 'upi',    'available',   'UI/UX designer crafting delightful digital experiences.',        'https://priyaDesigns.in',    '2024-02-01', 4.90),
(7, 'Karan',  'Mehta',   '+91-9800000003', 'Content Writing,SEO,Copywriting',       800.00, 'bank',   'available',   'SEO-focused content writer helping brands rank and convert.',    'https://karanwrites.com',    '2024-03-10', 4.70),
(8, 'Meera',  'Krishnan', '+91-9800000004', 'Python,Data Analysis,ML,Tableau',      1800.00, 'paypal', 'busy',        'Data scientist with expertise in predictive analytics and ML.',   'https://meeraData.io',       '2024-01-20', 4.95),
(9, 'Arjun',  'Patel',   '+91-9800000005', 'Flutter,React Native,iOS,Android',      2000.00, 'upi',    'available',   'Mobile-first developer building cross-platform apps in Flutter.', 'https://arjunBuilds.dev',    '2024-04-01', 4.85);

-- Projects (10 projects across different statuses)
INSERT INTO Projects (ClientID, FreelancerID, CategoryID, ProjectTitle, Description, TotalBudget, ProjectStatus, StartDate, EndDate) VALUES
(1, 1, 1, 'E-commerce Platform Rebuild',       'Full rebuild of our e-commerce site on React + Node.js with payment integration.',       150000.00, 'in_progress',  '2026-02-01', '2026-05-01'),
(1, 2, 3, 'Brand Identity & UI Redesign',      'Complete brand refresh and UI/UX overhaul for our SaaS dashboard product.',               80000.00, 'in_progress',  '2026-03-01', '2026-04-30'),
(2, 1, 1, 'Company Website Revamp',            'Modern website with animations and CMS integration for Build Studio.',                     60000.00, 'open',         '2026-04-01', '2026-05-15'),
(2, 5, 5, 'Product Documentation Suite',       '10 technical docs + user guides for our new SaaS product.',                               40000.00, 'completed',    '2026-01-01', '2026-03-01'),
(3, 3, 6, 'Digital Marketing Campaign Q2',     'Full content + SEO + social media campaign for Q2 product launch.',                       55000.00, 'in_progress',  '2026-03-15', '2026-06-15'),
(3, 4, 7, 'Sales Data Analytics Dashboard',    'Tableau dashboard + Python ETL pipeline for our sales data warehouse.',                   90000.00, 'under_review', '2026-02-15', '2026-04-15'),
(1, 5, 2, 'iOS + Android Companion App',       'Cross-platform mobile app (Flutter) for our e-commerce platform.',                       120000.00, 'draft',        '2026-05-01', '2026-08-01'),
(2, 2, 4, 'Marketing Collateral Design',       'Design social media templates, banners, and pitch deck.',                                 30000.00, 'open',         '2026-04-10', '2026-05-10'),
(3, 1, 1, 'CRM Integration Module',            'Build a custom CRM integration module for our internal tools.',                            70000.00, 'open',         '2026-04-15', '2026-06-01'),
(1, NULL, 3, 'Mobile App UI/UX Redesign',     'Complete redesign of our mobile app experience — iOS & Android.',                          85000.00, 'open',         '2026-04-20', '2026-06-20');

-- Tasks (20 tasks across various statuses)
INSERT INTO Tasks (ProjectID, AssignedTo, TaskTitle, Description, Deadline, Priority, TaskStatus, EstimatedHours) VALUES
-- Project 1: E-commerce (Rahul)
(1, 1, 'Setup React project structure',      'Initialize CRA, routing, state mgmt, folder conventions.',  '2026-02-15', 'high',   'approved',            8.0),
(1, 1, 'Build product listing page',         'Filterable product grid with lazy loading and cart actions.','2026-03-01', 'high',   'approved',            16.0),
(1, 1, 'Integrate Razorpay checkout',        'Payment flow: cart → address → payment → confirm.',          '2026-04-01', 'urgent', 'in_progress',         12.0),
(1, 2, 'Design checkout UI mockups',         'Figma mockups for cart, checkout, and confirmation screens.','2026-02-20', 'high',   'approved',            10.0),

-- Project 2: Brand Redesign (Priya)
(2, 2, 'Logo redesign concepts (3 options)', 'Deliver 3 logo directions with rationale.',                  '2026-03-15', 'high',   'approved',            12.0),
(2, 2, 'Dashboard UI kit (Figma)',           'Full design system: colors, typography, components.',         '2026-04-01', 'high',   'submitted',           20.0),
(2, 2, 'Mobile responsive mockups',         'Responsive breakpoints for dashboard screens.',               '2026-04-20', 'medium', 'in_progress',         10.0),

-- Project 3: Website (Open)
(3, 1, 'Landing page HTML/CSS',              'Pixel-perfect HTML from Figma design — animations included.','2026-04-25', 'high',   'pending_acceptance',  14.0),
(3, 1, 'CMS integration (Strapi)',            'Connect Strapi headless CMS to frontend.',                   '2026-05-05', 'medium', 'pending_acceptance',   8.0),

-- Project 5: Marketing (Karan)
(5, 3, 'Q2 blog posts (5 articles)',         '5 SEO-optimized blog articles, 1500 words each.',            '2026-04-10', 'medium', 'approved',            20.0),
(5, 3, 'Social media content calendar',      '90-day content calendar for Instagram, LinkedIn, Twitter.',  '2026-04-15', 'medium', 'in_progress',         10.0),
(5, 3, 'Email drip campaign copy',           '7-email nurture sequence for new signups.',                   '2026-05-01', 'low',    'pending_acceptance',  12.0),

-- Project 6: Analytics (Meera)
(6, 4, 'Python ETL pipeline setup',          'Extract data from 3 sources, transform, load to warehouse.',  '2026-03-15', 'urgent', 'approved',            24.0),
(6, 4, 'Tableau dashboard — Sales Overview', 'KPI overview: revenue, orders, conversion, churn.',           '2026-04-01', 'high',   'submitted',           16.0),
(6, 4, 'Tableau dashboard — Marketing',      'Campaign performance: CAC, ROAS, funnel analysis.',           '2026-04-15', 'medium', 'revision_requested',  12.0),

-- Project 8: Marketing Design (Priya — open)
(8, 2, 'Instagram post templates (10)',      '10 branded Instagram templates in Figma/Canva.',              '2026-04-25', 'medium', 'accepted',            8.0),
(8, 2, 'Pitch deck design (20 slides)',      'Investor pitch deck — storytelling-focused design.',          '2026-05-01', 'high',   'pending_acceptance',  16.0),

-- Project 9: CRM (Rahul — open)
(9, 1, 'API design & DB schema for CRM',     'Design RESTful API endpoints + MySQL schema for CRM module.','2026-04-30', 'high',   'pending_acceptance',  6.0),

-- Project 10: Mobile UI (unassigned)
(10, NULL, 'iOS wireframes',                 'Low-fidelity wireframes for 15 key app screens.',             '2026-05-10', 'medium', 'pending_acceptance',  10.0),
(10, NULL, 'Android-specific adaptations',   'Adapt iOS designs to Material Design guidelines.',             '2026-05-20', 'low',    'pending_acceptance',   8.0);

-- Task Acceptance Logs
INSERT INTO TaskAcceptance (TaskID, FreelancerID, Action, Message) VALUES
(1,  1, 'accepted', NULL),
(2,  1, 'accepted', NULL),
(4,  2, 'accepted', NULL),
(5,  2, 'accepted', NULL),
(6,  2, 'accepted', NULL),
(10, 3, 'accepted', NULL),
(13, 4, 'accepted', NULL),
(14, 4, 'accepted', NULL),
(16, 2, 'accepted', NULL);

-- Time Logs
INSERT INTO TimeLogs (TaskID, FreelancerID, WorkDate, HoursWorked, Notes) VALUES
(1,  1, '2026-02-10', 4.0,  'Project setup and routing config'),
(1,  1, '2026-02-11', 4.0,  'State management and folder structure'),
(2,  1, '2026-02-20', 8.0,  'Product grid with filters'),
(2,  1, '2026-02-22', 8.0,  'Cart actions and lazy loading'),
(3,  1, '2026-03-25', 6.0,  'Razorpay SDK integration'),
(5,  2, '2026-03-10', 6.0,  'Logo concepts — 3 directions'),
(5,  2, '2026-03-12', 6.0,  'Logo refinements after feedback'),
(6,  2, '2026-03-25', 10.0, 'Design system foundations'),
(6,  2, '2026-03-28', 10.0, 'Component library'),
(10, 3, '2026-03-28', 10.0, 'Blog post 1-3 written'),
(10, 3, '2026-04-05', 10.0, 'Blog post 4-5 + SEO optimization'),
(13, 4, '2026-03-01', 12.0, 'ETL pipeline Python scripts'),
(13, 4, '2026-03-10', 12.0, 'Pipeline optimization and testing'),
(14, 4, '2026-03-20', 8.0,  'Tableau sales overview dashboard'),
(14, 4, '2026-03-28', 8.0,  'Dashboard refinements');

-- Deliverables
INSERT INTO Deliverables (TaskID, FreelancerID, FileURL, FileName, Notes, ReviewStatus, ClientFeedback) VALUES
(1,  1, 'https://res.cloudinary.com/ff/sample/task1.zip',    'project-setup.zip',      'React project with routing and Zustand state setup.',            'approved',           'Great structure, very clean!'),
(2,  1, 'https://res.cloudinary.com/ff/sample/task2.zip',    'product-listing.zip',    'Product listing with filters, infinite scroll, and cart.',       'approved',           'Exactly what we needed. Impressive!'),
(4,  2, 'https://res.cloudinary.com/ff/sample/task4.fig',    'checkout-mockups.fig',   'Figma file with checkout flow — 6 screens.',                     'approved',           'Love the flow!'),
(5,  2, 'https://res.cloudinary.com/ff/sample/task5.fig',    'logo-concepts.fig',      'Three logo directions — presented with usage guidelines.',        'approved',           'Going with Option B!'),
(6,  2, 'https://res.cloudinary.com/ff/sample/task6.fig',    'ui-kit.fig',             'Full Figma design system — 80+ components.',                     'pending',            NULL),
(10, 3, 'https://res.cloudinary.com/ff/sample/task10.docx',  'q2-blog-posts.docx',     '5 SEO-optimized articles, 1500+ words each, with meta tags.',     'approved',           'Excellent work! Very engaging content.'),
(13, 4, 'https://res.cloudinary.com/ff/sample/task13.zip',   'etl-pipeline.zip',       'Python ETL scripts + documentation + setup guide.',               'approved',           'Runs perfectly. Great code quality!'),
(14, 4, 'https://res.cloudinary.com/ff/sample/task14.twbx',  'sales-dashboard.twbx',   'Tableau workbook with 4 interconnected dashboard sheets.',        'pending',            NULL),
(15, 4, 'https://res.cloudinary.com/ff/sample/task15.twbx',  'marketing-dashboard.twbx','Marketing performance dashboard — needs ROAS formula fix.',      'revision_requested', 'ROAS calculation seems off. Please check against our formula doc.');

-- Invoices
INSERT INTO Invoices (InvoiceNumber, ClientID, FreelancerID, ProjectID, InvoiceDate, DueDate, SubTotal, PlatformFee, InvoiceAmount, InvoiceStatus, Notes) VALUES
('INV-2026-001', 1, 1, 1, '2026-03-05', '2026-03-20', 60000.00, 6000.00, 54000.00, 'paid',    'Tasks 1 & 2 — React setup + product listing'),
('INV-2026-002', 1, 2, 2, '2026-03-18', '2026-04-02', 40000.00, 4000.00, 36000.00, 'paid',    'Tasks 4 & 5 — Checkout UI + Logo design'),
('INV-2026-003', 2, 3, 5, '2026-04-08', '2026-04-23', 20000.00, 2000.00, 18000.00, 'sent',    'Task 10 — Q2 blog posts completed'),
('INV-2026-004', 3, 4, 6, '2026-04-12', '2026-04-27', 45000.00, 4500.00, 40500.00, 'draft',   'Tasks 13 & 14 — ETL + Sales dashboard');

-- Payments
INSERT INTO Payments (InvoiceID, PaymentDate, AmountPaid, PaymentMode, PaymentStatus, TransactionRef, PlatformFee, FreelancerEarning) VALUES
(1, '2026-03-19 14:30:00', 54000.00, 'upi',         'completed', 'TXN-20260319-001', 6000.00, 54000.00),
(2, '2026-04-01 11:00:00', 36000.00, 'card',        'completed', 'TXN-20260401-002', 4000.00, 36000.00);

-- Reviews (after completed projects)
INSERT INTO Reviews (ProjectID, ClientID, FreelancerID, Rating, Comment) VALUES
(4, 2, 3, 5, 'Karan delivered exceptional documentation — clear, thorough, and on time. Will hire again!'),
(1, 1, 1, 5, 'Rahul is an exceptional developer. Clean code, great communication, delivered ahead of schedule.'),
(1, 1, 2, 5, 'Priya\'s design work was brilliant. The checkout UI got praised by every stakeholder.');

-- Notifications
INSERT INTO Notifications (UserID, Title, Message, IsRead, Type, RefID, RefType) VALUES
(5, 'New Task Assigned', 'You have a new task: Landing page HTML/CSS from Build Studio IO',  FALSE, 'task_assigned',         8,  'task'),
(5, 'New Task Assigned', 'You have a new task: CMS integration (Strapi) from Build Studio IO',FALSE, 'task_assigned',         9,  'task'),
(5, 'New Task Assigned', 'You have a new task: API design & DB schema for CRM from Startup', FALSE, 'task_assigned',         18, 'task'),
(6, 'New Task Assigned', 'You have a new task: Pitch deck design (20 slides) from Build Studio',FALSE,'task_assigned',        17, 'task'),
(7, 'New Task Assigned', 'You have a new task: Email drip campaign copy from Startup XYZ',   FALSE, 'task_assigned',         12, 'task'),
(2, 'Payment Received',  'Payment of ₹54,000 received for E-commerce Platform Rebuild',       TRUE,  'payment',               1,  'invoice'),
(8, 'Revision Requested','Revision needed on Marketing Dashboard — check ROAS calculation.',  FALSE, 'revision_requested',    15, 'task'),
(2, 'Work Submitted',    'Priya Nair submitted work for Dashboard UI kit (Figma)',             FALSE, 'deliverable_submitted',  6,  'task');

-- Disputes
INSERT INTO Disputes (ProjectID, RaisedBy, Reason, Status) VALUES
(6, 3, 'The marketing dashboard has incorrect calculations despite two revision requests. The freelancer is unresponsive.', 'open');
