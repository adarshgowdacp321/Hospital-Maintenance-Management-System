CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    full_name VARCHAR(120),
    hashed_password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS equipment (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    serial_number VARCHAR(100) UNIQUE NOT NULL,
    location VARCHAR(150) NOT NULL,
    status VARCHAR(50) NOT NULL,
    downtime_hours INTEGER DEFAULT 0,
    purchase_date DATE,
    warranty_until DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS maintenance_requests (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    equipment_id INTEGER REFERENCES equipment(id) ON DELETE SET NULL,
    scheduled_date DATE,
    due_date DATE,
    status VARCHAR(50) NOT NULL,
    assigned_to INTEGER REFERENCES users(id) ON DELETE SET NULL,
    request_type VARCHAR(50) NOT NULL,
    priority VARCHAR(50) NOT NULL,
    estimated_cost INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS work_orders (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    equipment_id INTEGER REFERENCES equipment(id) ON DELETE SET NULL,
    maintenance_id INTEGER REFERENCES maintenance_requests(id) ON DELETE SET NULL,
    requested_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    assigned_to INTEGER REFERENCES users(id) ON DELETE SET NULL,
    status VARCHAR(50) NOT NULL,
    priority VARCHAR(50) NOT NULL,
    cost INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS complaints (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    reported_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    equipment_id INTEGER REFERENCES equipment(id) ON DELETE SET NULL,
    department VARCHAR(100) NOT NULL DEFAULT 'General',
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inventory_parts (
    id SERIAL PRIMARY KEY,
    part_name VARCHAR(150) NOT NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    quantity INTEGER NOT NULL,
    location VARCHAR(150) NOT NULL,
    threshold INTEGER DEFAULT 0,
    unit_price INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    level VARCHAR(50) NOT NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO roles (name) VALUES
('admin'),
('manager'),
('technician'),
('staff')
ON CONFLICT DO NOTHING;

INSERT INTO users (username, email, full_name, hashed_password, role, is_active) VALUES
('Adarsh', 'adarsh@hospital.com', 'Admin Adarsh', '$pbkdf2-sha256$29000$AWBMqRWi1FpLaU1JCYHQ2g$jE47UhCyrWbgikw5LTgeK./6i6ARuQjMT9/26YOHiUg', 'admin', true),
('manager', 'manager@hospital.com', 'Operations Manager', '$pbkdf2-sha256$29000$AWBMqRWi1FpLaU1JCYHQ2g$jE47UhCyrWbgikw5LTgeK./6i6ARuQjMT9/26YOHiUg', 'manager', true),
('tech1', 'tech1@hospital.com', 'Lead Technician', '$pbkdf2-sha256$29000$AWBMqRWi1FpLaU1JCYHQ2g$jE47UhCyrWbgikw5LTgeK./6i6ARuQjMT9/26YOHiUg', 'technician', true),
('staff1', 'staff1@hospital.com', 'Ward Staff', '$pbkdf2-sha256$29000$AWBMqRWi1FpLaU1JCYHQ2g$jE47UhCyrWbgikw5LTgeK./6i6ARuQjMT9/26YOHiUg', 'staff', true)
ON CONFLICT DO NOTHING;

INSERT INTO equipment (name, category, serial_number, location, status, downtime_hours, purchase_date, warranty_until) VALUES
('MRI Scanner', 'Imaging', 'MRI-001', 'Radiology', 'operational', 42, '2021-10-14', '2027-10-14'),
('CT Scanner', 'Imaging', 'CT-022', 'Radiology', 'operational', 18, '2022-03-08', '2028-03-08'),
('Ultrasound System', 'Imaging', 'US-110', 'Maternity', 'operational', 12, '2023-02-20', '2028-02-20'),
('ECG Monitor', 'Monitoring', 'ECG-2034', 'Cardiology', 'needs maintenance', 8, '2023-01-15', '2026-01-15'),
('Ventilator', 'Respiratory', 'VENT-3245', 'ICU', 'operational', 25, '2021-06-01', '2026-06-01'),
('Infusion Pump', 'Therapy', 'INF-050', 'ICU', 'operational', 5, '2024-01-18', '2029-01-18'),
('Defibrillator', 'Emergency', 'DEF-616', 'Emergency', 'operational', 10, '2022-05-10', '2027-05-10'),
('Anesthesia Machine', 'OR', 'ANES-311', 'Surgery', 'operational', 32, '2021-11-02', '2026-11-02'),
('Patient Monitor', 'Monitoring', 'PAT-460', 'Ward 5', 'operational', 9, '2023-04-12', '2028-04-12'),
('Autoclave', 'Sterilization', 'AUTO-909', 'Sterile Processing', 'requires repair', 55, '2020-08-19', '2025-08-19'),
('Surgical Light', 'OR', 'SL-130', 'Surgery', 'operational', 14, '2022-09-05', '2027-09-05'),
('Endoscopy Tower', 'Endoscopy', 'ENDO-074', 'Endoscopy', 'operational', 4, '2023-11-01', '2028-11-01'),
('Anesthesia Ventilator', 'OR', 'AV-212', 'Surgery', 'operational', 7, '2022-12-10', '2027-12-10'),
('Respiratory Monitor', 'Respiratory', 'RESP-802', 'ICU', 'operational', 6, '2023-05-07', '2028-05-07'),
('Dialysis Machine', 'Renal', 'DIA-901', 'Dialysis', 'operational', 16, '2022-07-18', '2027-07-18'),
('Lab Analyzer', 'Laboratory', 'LAB-405', 'Lab', 'operational', 2, '2024-02-28', '2029-02-28'),
('Blood Gas Analyzer', 'Laboratory', 'BGA-188', 'Lab', 'operational', 5, '2023-08-09', '2028-08-09'),
('Wheelchair', 'Mobility', 'WHC-055', 'Main Lobby', 'operational', 1, '2024-04-01', '2029-04-01'),
('ECG Lead Cable', 'Consumables', 'CABLE-702', 'Cardiology Store', 'operational', 0, '2024-04-01', '2029-04-01'),
('Suction Pump', 'OR', 'SUC-930', 'Surgery', 'maintenance required', 20, '2022-10-26', '2027-10-26')
ON CONFLICT DO NOTHING;

INSERT INTO maintenance_requests (title, description, equipment_id, scheduled_date, due_date, status, assigned_to, request_type, priority, estimated_cost) VALUES
('Quarterly MRI calibration', 'Calibration and software validation for MRI Scanner', 1, '2026-06-20', '2026-06-22', 'scheduled', 3, 'preventive', 'high', 5500),
('Replace ECG lead cables', 'Worn cables on ECG monitor require replacement', 4, '2026-06-10', '2026-06-12', 'in progress', 3, 'corrective', 'medium', 420),
('Autoclave repair', 'Repair and validation service for sterilization autoclave', 10, '2026-06-03', '2026-06-06', 'open', 3, 'corrective', 'high', 980),
('Ventilator preventive service', 'Replace filters and verify alarms on unit', 5, '2026-05-28', '2026-05-30', 'completed', 3, 'preventive', 'low', 320)
ON CONFLICT DO NOTHING;

INSERT INTO work_orders (title, description, equipment_id, maintenance_id, requested_by, assigned_to, status, priority, cost) VALUES
('MRI calibration work order', 'Complete calibration work order for MRI Scanner', 1, 1, 2, 3, 'open', 'high', 640),
('ECG cable replacement', 'Corrective replacement for ECG monitor cables', 4, 2, 4, 3, 'open', 'medium', 500),
('Autoclave service order', 'Perform full autoclave service and validation', 10, 3, 2, 3, 'in progress', 'high', 1150),
('Wheelchair maintenance', 'Repair mobility wheelchair brake and wheel assembly', 18, NULL, 4, 3, 'scheduled', 'medium', 150)
ON CONFLICT DO NOTHING;

INSERT INTO complaints (title, description, reported_by, equipment_id, department, status) VALUES
('Ventilator alarm issues', 'Alarm sounds intermittently in ICU ventilator', 4, 5, 'Respiratory', 'open'),
('MRI room temperature', 'Temperature in MRI suite fluctuates during scans', 4, 1, 'Radiology', 'open'),
('Autoclave cycle failure', 'Autoclave fails to complete the sterilization cycle', 4, 10, 'Sterilization', 'in progress'),
('Bedboard crack', 'Calibration bed has a hairline crack under the mattress', 4, 9, 'Facilities', 'resolved')
ON CONFLICT DO NOTHING;

INSERT INTO inventory_parts (part_name, sku, quantity, location, threshold, unit_price) VALUES
('X-Ray Tube', 'PART-XRAY-001', 2, 'Radiology Store', 1, 12000),
('ECG Lead Cable', 'PART-ECG-002', 10, 'Cardiology Store', 3, 120),
('Ventilator Filter', 'PART-VNT-003', 8, 'ICU Store', 2, 85),
('Surgical Mask Box', 'PART-SM-004', 120, 'Supplies', 30, 18),
('Sterile Gloves Pair', 'PART-GLO-005', 200, 'Supplies', 40, 12),
('Infusion Set', 'PART-INF-006', 24, 'Pharmacy', 8, 45),
('Oxygen Sensor', 'PART-O2-007', 6, 'ICU Store', 2, 230),
('Catheter Kit', 'PART-CAT-008', 35, 'Ward Store', 10, 55),
('IV Stand', 'PART-IV-009', 14, 'CSU Storage', 4, 130),
('Pulse Oximeter Probe', 'PART-PO-010', 9, 'General Store', 3, 50)
ON CONFLICT DO NOTHING;

INSERT INTO notifications (message, level, user_id, is_read) VALUES
('New maintenance task assigned to you.', 'info', 3, false),
('Inventory low on ECG Lead Cable.', 'warning', 2, false),
('Autoclave requires immediate service.', 'warning', 1, false),
('Complaint submitted for MRI temperature control.', 'info', 1, false),
('Work order created for surgical light adjustment.', 'info', 3, false)
ON CONFLICT DO NOTHING;
