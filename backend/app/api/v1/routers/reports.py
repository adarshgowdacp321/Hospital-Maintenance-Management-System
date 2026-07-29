from io import BytesIO
from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy import func
from sqlalchemy.orm import Session
from openpyxl import Workbook
from fpdf import FPDF

from app.core.dependencies import get_db, require_manager, require_staff_or_higher
from app.schemas.report import ReportOverview
from app.models.maintenance import MaintenanceRequest
from app.models.work_order import WorkOrder
from app.models.complaint import Complaint
from app.models.inventory import InventoryPart
from app.models.equipment import Equipment
from app.models.user import User

router = APIRouter()


@router.get('/overview', response_model=ReportOverview)
def overview(db: Session = Depends(get_db), user=Depends(require_staff_or_higher)):
    equipment_count = db.query(func.count(Equipment.id)).scalar() or 0
    maintenance_count = db.query(func.count(MaintenanceRequest.id)).scalar() or 0
    open_work_orders = db.query(func.count(WorkOrder.id)).filter(WorkOrder.status == 'open').scalar() or 0
    technician_count = db.query(func.count(User.id)).filter(User.role == 'technician').scalar() or 0
    inventory_count = db.query(func.count(InventoryPart.id)).scalar() or 0
    return {
        'equipment_count': equipment_count,
        'maintenance_count': maintenance_count,
        'open_work_orders': open_work_orders,
        'technician_count': technician_count,
        'inventory_count': inventory_count,
    }


@router.get('/analytics')
def analytics(db: Session = Depends(get_db), user=Depends(require_staff_or_higher)):
    maintenance_by_status = [
        {'status': status, 'count': count}
        for status, count in db.query(MaintenanceRequest.status, func.count(MaintenanceRequest.id)).group_by(MaintenanceRequest.status).all()
    ]
    complaint_by_department = [
        {'department': department, 'count': count}
        for department, count in db.query(Complaint.department, func.count(Complaint.id)).group_by(Complaint.department).all()
    ]
    top_equipment = [
        {'name': name, 'downtime_hours': downtime}
        for name, downtime in db.query(Equipment.name, Equipment.downtime_hours).order_by(Equipment.downtime_hours.desc()).limit(5).all()
    ]
    monthly_work = [
        {'month': month, 'orders': count}
        for month, count in db.query(func.to_char(WorkOrder.created_at, 'Mon YYYY'), func.count(WorkOrder.id)).group_by(func.to_char(WorkOrder.created_at, 'Mon YYYY')).order_by(func.min(WorkOrder.created_at)).all()
    ]
    return {
        'maintenance_by_status': maintenance_by_status,
        'complaint_by_department': complaint_by_department,
        'top_equipment': top_equipment,
        'monthly_work': monthly_work,
    }


@router.get('/export/excel')
def export_excel(db: Session = Depends(get_db), manager=Depends(require_manager)):
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = 'HMS Summary'
    rows = [
        ('Metric', 'Value'),
        ('Total Equipment', db.query(func.count(Equipment.id)).scalar() or 0),
        ('Total Maintenance', db.query(func.count(MaintenanceRequest.id)).scalar() or 0),
        ('Open Work Orders', db.query(func.count(WorkOrder.id)).filter(WorkOrder.status == 'open').scalar() or 0),
        ('Technicians', db.query(func.count(User.id)).filter(User.role == 'technician').scalar() or 0),
        ('Inventory Parts', db.query(func.count(InventoryPart.id)).scalar() or 0),
    ]
    for row in rows:
        sheet.append(row)

    buffer = BytesIO()
    workbook.save(buffer)
    buffer.seek(0)
    return StreamingResponse(buffer, media_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', headers={
        'Content-Disposition': 'attachment; filename=HMS_Summary.xlsx'
    })


@router.get('/export/pdf')
def export_pdf(db: Session = Depends(get_db), manager=Depends(require_manager)):
    pdf = FPDF(orientation='P', unit='mm', format='A4')
    pdf.add_page()
    pdf.set_font('Helvetica', 'B', 16)
    pdf.cell(0, 10, 'Hospital Maintenance System Report', ln=1)
    pdf.set_font('Helvetica', '', 12)
    rows = [
        ('Total Equipment', db.query(func.count(Equipment.id)).scalar() or 0),
        ('Total Maintenance', db.query(func.count(MaintenanceRequest.id)).scalar() or 0),
        ('Open Work Orders', db.query(func.count(WorkOrder.id)).filter(WorkOrder.status == 'open').scalar() or 0),
        ('Technicians', db.query(func.count(User.id)).filter(User.role == 'technician').scalar() or 0),
        ('Inventory Parts', db.query(func.count(InventoryPart.id)).scalar() or 0),
    ]
    for name, value in rows:
        pdf.cell(0, 9, f'{name}: {value}', ln=1)

    buffer = BytesIO(pdf.output(dest='S').encode('latin-1'))
    return StreamingResponse(buffer, media_type='application/pdf', headers={
        'Content-Disposition': 'attachment; filename=HMS_Report.pdf'
    })
