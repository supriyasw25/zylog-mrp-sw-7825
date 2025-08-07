using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ClosedXML.Excel;
using Zylog_Domain.Model.GateEntry;

namespace Zylog_Domain.Repositories
{
    public class GateEntryOutwardForGoodsRepository : IGateEntryOutwardForGoods
    {
        private bool isDisposed;
        private readonly DataContext _context;
        private readonly IMapper _mapper;

        public GateEntryOutwardForGoodsRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<object> GetGateEntryOutwardForGoodsListDetails(ParameterParams parameterParams)
        {
            var query = from g in _context.GateEntryOutwardForGoods
                        join b in _context.Branch on g.BrId equals b.BrId
                        join d in _context.Department on g.DepartmentId equals d.DepartmentId
                        join t in _context.Transporter on g.TransporterId equals t.TransporterId
                        where g.IsActive == true
                        orderby g.GateEntryOutwardForGoodsId descending
                        select new GateEntryOutwardForGoodsDto
                        {
                            GateEntryOutwardForGoodsId = g.GateEntryOutwardForGoodsId,
                            BrId = g.BrId,
                            DepartmentId = g.DepartmentId,
                            TransporterId = g.TransporterId,
                            DocumentType = g.DocumentType,
                            DocumentNo = g.DocumentNo,
                            Series = g.Series,
                            DocDate = g.DocDate,
                            ArInvoiceNo = g.ArInvoiceNo,
                            DestinationType = g.DestinationType,
                            Vehicle = g.Vehicle,
                            VehicleNo = g.VehicleNo,
                            NameOfEmployee = g.NameOfEmployee,
                            PhotoOfVehicleNo = g.PhotoOfVehicleNo,
                            PhotoOfMaterial = g.PhotoOfMaterial,
                            DocNum = g.DocNum,
                            OutTime = g.OutTime,
                            CustomerName = g.CustomerName,
                            DestinationName = g.DestinationName,
                            DriverContactNo = g.DriverContactNo,
                            GrossWeightOfVehicle = g.GrossWeightOfVehicle,
                            DriverName = g.DriverName,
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
                    (x.VehicleNo != null && x.VehicleNo.ToLower().Contains(search)) ||
                    (x.CustomerName != null && x.CustomerName.ToLower().Contains(search)) ||
                    (x.DriverName != null && x.DriverName.ToLower().Contains(search)));
            }

            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();

                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Gate Entry Outward For Goods List");
                     
                    worksheet.Cell(1, 1).Value = "Document No";
                    worksheet.Cell(1, 2).Value = "Doc Date";
                    worksheet.Cell(1, 3).Value = "Customer Name";
                    worksheet.Cell(1, 4).Value = "Vehicle No";
                    worksheet.Cell(1, 5).Value = "Driver Name";
                    worksheet.Cell(1, 6).Value = "Destination";
                    worksheet.Cell(1, 7).Value = "Out Time";
                    worksheet.Cell(1, 8).Value = "Status";

                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.DocumentNo;
                        worksheet.Cell(row, 2).Value = item.DocDate?.ToString("dd/MM/yyyy") ?? "";
                        worksheet.Cell(row, 3).Value = item.CustomerName;
                        worksheet.Cell(row, 4).Value = item.VehicleNo;
                        worksheet.Cell(row, 5).Value = item.DriverName;
                        worksheet.Cell(row, 6).Value = item.DestinationName;
                        worksheet.Cell(row, 7).Value = item.OutTime;
                        worksheet.Cell(row, 8).Value = item.IsActive ? "Active" : "Inactive";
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
            
            return await PagedList<GateEntryOutwardForGoodsDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }

        public async Task<GateEntryOutwardForGoodsWithItemsDto> GetGateEntryOutwardForGoodsById(int id)
        {
            var gateEntry = await _context.GateEntryOutwardForGoods
                .Include(g => g.Items)
                .Include(g => g.Branch)
                .Include(g => g.Department)
                .Include(g => g.Transporter)
                .Where(g => g.GateEntryOutwardForGoodsId == id && g.IsActive == true)
                .Select(g => new GateEntryOutwardForGoodsWithItemsDto
                {
                    GateEntryOutwardForGoodsId = g.GateEntryOutwardForGoodsId,
                    BrId = g.BrId,
                    DepartmentId = g.DepartmentId,
                    TransporterId = g.TransporterId,
                    DocumentType = g.DocumentType,
                    DocumentNo = g.DocumentNo,
                    Series = g.Series,
                    DocDate = g.DocDate,
                    ArInvoiceNo = g.ArInvoiceNo,
                    DestinationType = g.DestinationType,
                    Vehicle = g.Vehicle,
                    VehicleNo = g.VehicleNo,
                    NameOfEmployee = g.NameOfEmployee,
                    PhotoOfVehicleNo = g.PhotoOfVehicleNo,
                    PhotoOfMaterial = g.PhotoOfMaterial,
                    DocNum = g.DocNum,
                    OutTime = g.OutTime,
                    CustomerName = g.CustomerName,
                    DestinationName = g.DestinationName,
                    DriverContactNo = g.DriverContactNo,
                    GrossWeightOfVehicle = g.GrossWeightOfVehicle,
                    DriverName = g.DriverName,
                    BranchName = g.Branch.BranchName,
                    DepartmentName = g.Department.DepartmentName,
                    TransporterName = g.Transporter.TransporterName,
                    IsActive = g.IsActive,
                    Remark = g.Remark,
                    CreatedAt = g.CreatedDate,
                    UpdatedAt = g.UpdatedDate ?? g.CreatedDate,
                    Items = g.Items.Select(i => new GateEntryOutwardForGoodsItemDto
                    {
                        GateEntryOutwardForGoodsItemId = i.GateEntryOutwardForGoodsItemId,
                        GateEntryOutwardForGoodsId = i.GateEntryOutwardForGoodsId,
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

        public async Task<GateEntryOutwardForGoods> GetGateEntryOutwardForGoodsMasterById(int id)
        {
            return await _context.GateEntryOutwardForGoods
                .Include(g => g.Items)
                .SingleOrDefaultAsync(x => x.GateEntryOutwardForGoodsId == id && x.IsActive == true);
        }

        public void AddGateEntryOutwardForGoods(GateEntryOutwardForGoodsWithItemsDto gateEntryDto)
        {
            var gateEntry = _mapper.Map<GateEntryOutwardForGoods>(gateEntryDto);
            _context.GateEntryOutwardForGoods.Add(gateEntry);
        }

        public void UpdateGateEntryOutwardForGoods(GateEntryOutwardForGoods gateEntry)
        {
            _context.Entry(gateEntry).State = EntityState.Modified;
        }

        public void DeleteGateEntryOutwardForGoods(GateEntryOutwardForGoods gateEntry)
        {
            gateEntry.IsActive = false;
            _context.Entry(gateEntry).State = EntityState.Modified;
        }

        public async Task<bool> DocumentNoExistsAsync(string documentNo)
        {
            return await _context.GateEntryOutwardForGoods
                .AnyAsync(g => g.DocumentNo.ToLower() == documentNo.ToLower() && g.IsActive == true);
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
