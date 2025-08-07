using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ClosedXML.Excel;

namespace Zylog_Domain.Repositories
{
    public class GateEntryMatInwardRepository : IGateEntryMatInward
    {
        private bool isDisposed;
        private readonly DataContext _context;
        private readonly IMapper _mapper;

        public GateEntryMatInwardRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<object> GetGateEntryMatInwardListDetails(ParameterParams parameterParams)
        {
            var query = from g in _context.GateEntryMatInward
                        join b in _context.Branch on g.BrId equals b.BrId
                        join d in _context.Department on g.DepartmentId equals d.DepartmentId
                        join t in _context.Transporter on g.TransporterId equals t.TransporterId
                        where g.IsActive == true
                        orderby g.GateEntryMatInwardId descending
                        select new GateEntryMatInwardDto
                        {
                            GateEntryMatInwardId = g.GateEntryMatInwardId,
                            BrId = g.BrId,
                            DepartmentId = g.DepartmentId,
                            TransporterId = g.TransporterId,
                            GateEntryMatInwardNumber = g.GateEntryMatInwardNumber,
                            DocumentType = g.DocumentType,
                            DocumentNo = g.DocumentNo,
                            SupplierCode = g.SupplierCode,
                            SupplierName = g.SupplierName,
                            InvoiceNumber = g.InvoiceNumber,
                            InvoiceDate = g.InvoiceDate,
                            SupplierInvoiceAmount = g.SupplierInvoiceAmount,
                            TypeOfInward = g.TypeOfInward,
                            BaseDocumentNo = g.BaseDocumentNo,
                            GrossWeightOfVehicle = g.GrossWeightOfVehicle,
                            DriverName = g.DriverName,
                            DriverContactNo = g.DriverContactNo,
                            LrNo = g.LrNo,
                            LrDate = g.LrDate,
                            DocDate = g.DocDate,
                            InTime = g.InTime,
                            OutDate = g.OutDate,
                            VehicleNo = g.VehicleNo,
                            EmployeeName = g.EmployeeName,
                            Observation = g.Observation,
                            GrossWtOfEmptyVehicle = g.GrossWtOfEmptyVehicle,
                            PhotoOfMaterial = g.PhotoOfMaterial,
                            PhotoOfVehicleNo = g.PhotoOfVehicleNo,
                            BranchName = b.BranchName,
                            DepartmentName = d.DepartmentName,
                            TransporterName = t.TransporterName,
                            IsActive = g.IsActive,
                            Remark = g.Remark,
                            CreatedAt = g.CreatedDate,
                            UpdatedAt = g.UpdatedDate ?? g.CreatedDate
                        };

            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => 
                    (x.DocumentNo != null && x.DocumentNo.ToLower().Contains(search)) || 
                    (x.SupplierName != null && x.SupplierName.ToLower().Contains(search)) ||
                    (x.VehicleNo != null && x.VehicleNo.ToLower().Contains(search)) ||
                    (x.DriverName != null && x.DriverName.ToLower().Contains(search)));
            }

            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();

                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Gate Entry Mat Inward List");
                     
                    worksheet.Cell(1, 1).Value = "Document No";
                    worksheet.Cell(1, 2).Value = "Document Date";
                    worksheet.Cell(1, 3).Value = "Supplier Name";
                    worksheet.Cell(1, 4).Value = "Vehicle No";
                    worksheet.Cell(1, 5).Value = "Driver Name";
                    worksheet.Cell(1, 6).Value = "Transporter Name";
                    worksheet.Cell(1, 7).Value = "Department Name";
                    worksheet.Cell(1, 8).Value = "Invoice Amount";
                    worksheet.Cell(1, 9).Value = "In Time";
                    worksheet.Cell(1, 10).Value = "Status";

                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.DocumentNo;
                        worksheet.Cell(row, 2).Value = item.DocDate?.ToString("dd/MM/yyyy") ?? "";
                        worksheet.Cell(row, 3).Value = item.SupplierName;
                        worksheet.Cell(row, 4).Value = item.VehicleNo;
                        worksheet.Cell(row, 5).Value = item.DriverName;
                        worksheet.Cell(row, 6).Value = item.TransporterName;
                        worksheet.Cell(row, 7).Value = item.DepartmentName;
                        worksheet.Cell(row, 8).Value = item.SupplierInvoiceAmount;
                        worksheet.Cell(row, 9).Value = item.InTime;
                        worksheet.Cell(row, 10).Value = item.IsActive ? "Active" : "Inactive";
                        row++;
                    }

                    worksheet.Columns().AdjustToContents();

                    using (var stream = new MemoryStream())
                    {
                        workbook.SaveAs(stream);
                        return stream.ToArray();  
                    }
                }
            } 
            
            return await PagedList<GateEntryMatInwardDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }

        public async Task<GateEntryMatInwardWithItemsDto> GetGateEntryMatInwardById(int id)
        {
            var gateEntry = await _context.GateEntryMatInward
                .Include(g => g.Items)
                .Include(g => g.Branch)
                .Include(g => g.Department)
                .Include(g => g.Transporter)
                .Where(g => g.GateEntryMatInwardId == id && g.IsActive == true)
                .Select(g => new GateEntryMatInwardWithItemsDto
                {
                    GateEntryMatInwardId = g.GateEntryMatInwardId,
                    BrId = g.BrId,
                    DepartmentId = g.DepartmentId,
                    TransporterId = g.TransporterId,
                    GateEntryMatInwardNumber = g.GateEntryMatInwardNumber,
                    DocumentType = g.DocumentType,
                    DocumentNo = g.DocumentNo,
                    SupplierCode = g.SupplierCode,
                    SupplierName = g.SupplierName,
                    InvoiceNumber = g.InvoiceNumber,
                    InvoiceDate = g.InvoiceDate,
                    SupplierInvoiceAmount = g.SupplierInvoiceAmount,
                    TypeOfInward = g.TypeOfInward,
                    BaseDocumentNo = g.BaseDocumentNo,
                    GrossWeightOfVehicle = g.GrossWeightOfVehicle,
                    DriverName = g.DriverName,
                    DriverContactNo = g.DriverContactNo,
                    LrNo = g.LrNo,
                    LrDate = g.LrDate,
                    DocDate = g.DocDate,
                    InTime = g.InTime,
                    OutDate = g.OutDate,
                    VehicleNo = g.VehicleNo,
                    EmployeeName = g.EmployeeName,
                    Observation = g.Observation,
                    GrossWtOfEmptyVehicle = g.GrossWtOfEmptyVehicle,
                    PhotoOfMaterial = g.PhotoOfMaterial,
                    PhotoOfVehicleNo = g.PhotoOfVehicleNo,
                    BranchName = g.Branch.BranchName,
                    DepartmentName = g.Department.DepartmentName,
                    TransporterName = g.Transporter.TransporterName,
                    IsActive = g.IsActive,
                    Remark = g.Remark,
                    CreatedAt = g.CreatedDate,
                    UpdatedAt = g.UpdatedDate ?? g.CreatedDate,
                    Items = g.Items.Select(i => new GateEntryMatInwardItemDto
                    {
                        GateEntryMatInwardItemId = i.GateEntryMatInwardItemId,
                        GateEntryMatInwardId = i.GateEntryMatInwardId,
                        ItemId = i.ItemId,
                        Code = i.Code,
                        Description = i.Description,
                        BaseQty = i.BaseQty,
                        ActualQty = i.ActualQty,
                        FreeText = i.FreeText
                    }).ToList()
                })
                .SingleOrDefaultAsync();

            return gateEntry;
        }

        public async Task<GateEntryMatInward?> GetGateEntryMatInwardMasterById(int id)
        {
            return await _context.GateEntryMatInward
                .Include(g => g.Items)
                .SingleOrDefaultAsync(x => x.GateEntryMatInwardId == id && x.IsActive == true);
        }

        public void AddGateEntryMatInward(GateEntryMatInwardWithItemsDto gateEntryDto)
        {
            var gateEntry = _mapper.Map<GateEntryMatInward>(gateEntryDto);
            _context.GateEntryMatInward.Add(gateEntry);
        }

        public void UpdateGateEntryMatInward(GateEntryMatInward gateEntry)
        {
            _context.Entry(gateEntry).State = EntityState.Modified;
        }

        public void DeleteGateEntryMatInward(GateEntryMatInward gateEntry)
        {
            gateEntry.IsActive = false;
            _context.Entry(gateEntry).State = EntityState.Modified;
        }

        public async Task<bool> DocumentNoExistsAsync(string documentNo)
        {
            return await _context.GateEntryMatInward
                .AnyAsync(g => g.DocumentNo != null && g.DocumentNo.ToLower() == documentNo.ToLower() && g.IsActive == true);
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        public void Dispose()
        {
            Dispose(true);
            GC.SuppressFinalize(this);
        }

        protected virtual void Dispose(bool disposing)
        {
            if (isDisposed) return;
            if (disposing)
            {
                // free managed resources
            }
            isDisposed = true;
        }
    }
}
