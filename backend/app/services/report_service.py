import csv
from io import StringIO
from fastapi.responses import StreamingResponse

def generate_csv_report(predictions) -> StreamingResponse:
    """
    Generates a CSV report from a list of prediction objects.
    """
    stream = StringIO()
    writer = csv.writer(stream)
    
    # Write header
    writer.writerow(["ID", "Date", "Disease", "Confidence", "Severity", "Health Score"])
    
    # Write rows
    for p in predictions:
        writer.writerow([
            p.id,
            p.created_at.strftime("%Y-%m-%d %H:%M:%S"),
            p.disease,
            f"{p.confidence:.2f}",
            p.severity_level,
            p.health_score
        ])
        
    stream.seek(0)
    response = StreamingResponse(iter([stream.getvalue()]), media_type="text/csv")
    response.headers["Content-Disposition"] = "attachment; filename=report.csv"
    return response

# Note: For PDF and XLSX, external libraries like reportlab and openpyxl would be required. 
# Implementing basic stubs for them if requested.
def generate_pdf_report(predictions):
    raise NotImplementedError("PDF generation requires additional libraries (e.g., reportlab).")

def generate_xlsx_report(predictions):
    raise NotImplementedError("XLSX generation requires additional libraries (e.g., openpyxl).")
