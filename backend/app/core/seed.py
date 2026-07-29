from datetime import date
from sqlalchemy.orm import Session
from app.core.security import get_password_hash
from app.models.user import User
from app.models.equipment import Equipment
from app.models.maintenance import MaintenanceRequest
from app.models.work_order import WorkOrder
from app.models.complaint import Complaint
from app.models.inventory import InventoryPart
from app.models.notification import Notification

DEFAULT_PASSWORD = 'Adarsh@123'
DEFAULT_HASHED = get_password_hash(DEFAULT_PASSWORD)

DEMO_USERS = [
    {'username': 'Adarsh', 'email': 'adarsh@hospital.com', 'full_name': 'Admin Adarsh', 'role': 'admin'},
    {'username': 'manager', 'email': 'manager@hospital.com', 'full_name': 'Operations Manager', 'role': 'manager'},
    {'username': 'tech1', 'email': 'tech1@hospital.com', 'full_name': 'Lead Technician', 'role': 'technician'},
    {'username': 'staff1', 'email': 'staff1@hospital.com', 'full_name': 'Ward Staff', 'role': 'staff'},
]

DEMO_EQUIPMENT = [
    ('MRI Scanner', 'Imaging', 'MRI-001', 'Radiology', 'operational', date(2021, 10, 14), date(2027, 10, 14), 42),
    ('CT Scanner', 'Imaging', 'CT-022', 'Radiology', 'operational', date(2022, 3, 8), date(2028, 3, 8), 18),
    ('Ultrasound System', 'Imaging', 'US-110', 'Maternity', 'operational', date(2023, 2, 20), date(2028, 2, 20), 12),
    ('ECG Monitor', 'Monitoring', 'ECG-2034', 'Cardiology', 'needs maintenance', date(2023, 1, 15), date(2026, 1, 15), 8),
    ('Ventilator', 'Respiratory', 'VENT-3245', 'ICU', 'operational', date(2021, 6, 1), date(2026, 6, 1), 25),
    ('Infusion Pump', 'Therapy', 'INF-050', 'ICU', 'operational', date(2024, 1, 18), date(2029, 1, 18), 5),
    ('Defibrillator', 'Emergency', 'DEF-616', 'Emergency', 'operational', date(2022, 5, 10), date(2027, 5, 10), 10),
    ('Anesthesia Machine', 'OR', 'ANES-311', 'Surgery', 'operational', date(2021, 11, 2), date(2026, 11, 2), 32),
    ('Patient Monitor', 'Monitoring', 'PAT-460', 'Ward 5', 'operational', date(2023, 4, 12), date(2028, 4, 12), 9),
    ('Autoclave', 'Sterilization', 'AUTO-909', 'Sterile Processing', 'requires repair', date(2020, 8, 19), date(2025, 8, 19), 55),
    ('Surgical Light', 'OR', 'SL-130', 'Surgery', 'operational', date(2022, 9, 5), date(2027, 9, 5), 14),
    ('Endoscopy Tower', 'Endoscopy', 'ENDO-074', 'Endoscopy', 'operational', date(2023, 11, 1), date(2028, 11, 1), 4),
    ('Anesthesia Ventilator', 'OR', 'AV-212', 'Surgery', 'operational', date(2022, 12, 10), date(2027, 12, 10), 7),
    ('Respiratory Monitor', 'Respiratory', 'RESP-802', 'ICU', 'operational', date(2023, 5, 7), date(2028, 5, 7), 6),
    ('Dialysis Machine', 'Renal', 'DIA-901', 'Dialysis', 'operational', date(2022, 7, 18), date(2027, 7, 18), 16),
    ('Lab Analyzer', 'Laboratory', 'LAB-405', 'Lab', 'operational', date(2024, 2, 28), date(2029, 2, 28), 2),
    ('Blood Gas Analyzer', 'Laboratory', 'BGA-188', 'Lab', 'operational', date(2023, 8, 9), date(2028, 8, 9), 5),
    ('Wheelchair', 'Mobility', 'WHC-055', 'Main Lobby', 'operational', date(2024, 4, 1), date(2029, 4, 1), 1),
    ('ECG Lead Cable', 'Consumables', 'CABLE-702', 'Cardiology Store', 'operational', date(2024, 4, 1), date(2029, 4, 1), 0),
    ('Suction Pump', 'OR', 'SUC-930', 'Surgery', 'maintenance required', date(2022, 10, 26), date(2027, 10, 26), 20),
]

DEMO_INVENTORY = [
    ('X-Ray Tube', 'PART-XRAY-001', 2, 'Radiology Store', 1, 12000),
    ('ECG Lead Cable', 'PART-ECG-002', 10, 'Cardiology Store', 3, 120),
    ('Ventilator Filter', 'PART-VNT-003', 8, 'ICU Store', 2, 85),
    ('Surgical Mask Box', 'PART-SM-004', 120, 'Supplies', 30, 18),
    ('Sterile Gloves Pair', 'PART-GLO-005', 200, 'Supplies', 40, 12),
    ('Infusion Set', 'PART-INF-006', 24, 'Pharmacy', 8, 45),
    ('Oxygen Sensor', 'PART-O2-007', 6, 'ICU Store', 2, 230),
    ('Catheter Kit', 'PART-CAT-008', 35, 'Ward Store', 10, 55),
    ('IV Stand', 'PART-IV-009', 14, 'CSU Storage', 4, 130),
    ('Pulse Oximeter Probe', 'PART-PO-010', 9, 'General Store', 3, 50),
]

DEMO_NOTIFICATIONS = [
    ('New maintenance task assigned to Lead Technician.', 'info', 3),
    ('Low inventory alert: ECG Lead Cable is below threshold.', 'warning', 2),
    ('Equipment service overdue: Autoclave requires repair.', 'warning', 1),
    ('New complaint submitted for Ventilator alarm issue.', 'info', 1),
    ('Work order created for surgical light adjustment.', 'info', 3),
]

DEMO_COMPLAINTS = [
    ('Ventilator alarm issues', 'Alarm sounds intermittently in ICU ventilator', 4, 5, 'open', 'Respiratory'),
    ('MRI room temperature', 'Temperature in MRI suite is unstable', 4, 1, 'open', 'Radiology'),
    ('Autoclave cycle failure', 'Autoclave in sterilization fails on cycle completion', 4, 10, 'in progress', 'Sterilization'),
    ('Bedboard crack', 'Calibration bed has a hairline crack under the mattress', 4, 9, 'resolved', 'Facilities'),
]

DEMO_MAINTENANCE = [
    ('Quarterly MRI calibration', 'Satellite calibration and software validation for MRI Scanner', 1, date(2026, 6, 20), date(2026, 6, 22), 'scheduled', 3, 'preventive', 'high', 5500),
    ('Replace ECG lead cables', 'Lead cables are worn and need replacement', 4, date(2026, 6, 10), date(2026, 6, 12), 'in progress', 3, 'corrective', 'medium', 420),
    ('Autoclave repair', 'Complete system repair and safety check for the autoclave', 10, date(2026, 6, 3), date(2026, 6, 6), 'open', 3, 'corrective', 'high', 980),
    ('Ventilator preventive service', 'Replace filters and verify alarm thresholds', 5, date(2026, 5, 28), date(2026, 5, 30), 'completed', 3, 'preventive', 'low', 320),
]

DEMO_WORK_ORDERS = [
    ('MRI calibration work order', 'Complete calibration work order for MRI Scanner', 1, 1, 2, 3, 'open', 'high', 640),
    ('ECG cable replacement', 'Complete corrective replacement for ECG monitor cables', 4, 2, 4, 3, 'open', 'medium', 500),
    ('Autoclave service order', 'Perform full autoclave service and validation', 10, 3, 2, 3, 'in progress', 'high', 1150),
    ('Wheelchair maintenance', 'Repair mobility wheelchair wheel and inspect brakes', 18, None, 4, 3, 'scheduled', 'medium', 150),
]


def initialize_demo_data(db: Session) -> None:
    if db.query(User).filter(User.username == 'Adarsh').first():
        return

    users = []
    for item in DEMO_USERS:
        users.append(User(username=item['username'], email=item['email'], full_name=item['full_name'], hashed_password=DEFAULT_HASHED, role=item['role']))
    db.add_all(users)
    db.commit()

    equipment_items = []
    for item in DEMO_EQUIPMENT:
        equipment_items.append(Equipment(
            name=item[0],
            category=item[1],
            serial_number=item[2],
            location=item[3],
            status=item[4],
            purchase_date=item[5],
            warranty_until=item[6],
            downtime_hours=item[7],
        ))
    db.add_all(equipment_items)
    db.commit()

    inventory_items = []
    for item in DEMO_INVENTORY:
        inventory_items.append(InventoryPart(
            part_name=item[0],
            sku=item[1],
            quantity=item[2],
            location=item[3],
            threshold=item[4],
            unit_price=item[5],
        ))
    db.add_all(inventory_items)
    db.commit()

    complaint_items = []
    for item in DEMO_COMPLAINTS:
        complaint_items.append(Complaint(
            title=item[0],
            description=item[1],
            reported_by=item[2],
            equipment_id=item[3],
            status=item[4],
            department=item[5],
        ))
    db.add_all(complaint_items)
    db.commit()

    maintenance_items = []
    for item in DEMO_MAINTENANCE:
        maintenance_items.append(MaintenanceRequest(
            title=item[0],
            description=item[1],
            equipment_id=item[2],
            scheduled_date=item[3],
            due_date=item[4],
            status=item[5],
            assigned_to=item[6],
            request_type=item[7],
            priority=item[8],
            estimated_cost=item[9],
        ))
    db.add_all(maintenance_items)
    db.commit()

    work_orders = []
    for item in DEMO_WORK_ORDERS:
        work_orders.append(WorkOrder(
            title=item[0],
            description=item[1],
            equipment_id=item[2],
            maintenance_id=item[3],
            requested_by=item[4],
            assigned_to=item[5],
            status=item[6],
            priority=item[7],
            cost=item[8],
        ))
    db.add_all(work_orders)
    db.commit()

    notifications = []
    for message, level, user_id in DEMO_NOTIFICATIONS:
        notifications.append(Notification(message=message, level=level, user_id=user_id))
    db.add_all(notifications)
    db.commit()
