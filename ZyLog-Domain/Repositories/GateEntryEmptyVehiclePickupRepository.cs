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
    public class GateEntryEmptyVehiclePickupRepository : IGateEntryEmptyVehiclePickup
    {
        private bool isDisposed;
        private readonly DataContext _context;
        private readonly IMapper _mapper;

        public GateEntryEmptyVehiclePickupRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<object> GetGateEntryEmptyVehiclePickupListDetails(ParameterParams parameterParams)
        {
            var query = from g in _context.GateEntryEmptyVehiclePickup
                        join b in _context.Branch on g.BrId equals b.BrId
                        join t in _context.Transporter on g.TransporterId equals t.TransporterId
                        where g.IsActive == true
                        orderby g.GateEntryEmptyVehiclePickupId descending
                        select new GateEntryEmptyVehiclePickupDto
                        {
                            GateEntryEmptyVehiclePickupId = g.GateEntryEmptyVehiclePickupId,
                            BrId = g.BrId,
                            TransporterId = g.TransporterId,
                            Series = g.Series,
                            GatePassNo = g.GatePassNo,
                            DocDate = g.DocDate,
                            InTime = g.InTime,
                            BranchName = b.BranchName,
                            TransporterName = t.TransporterName,
                            VehicleNo = g.VehicleNo,
                            GstNo = g.GstNo,
                            DriverName = g.DriverName,
                            DriverContactNo = g.DriverContactNo,
                            GrossWeightOfVehicle = g.GrossWeightOfVehicle,
                            GrWtOfEmptyVehicle = g.GrWtOfEmptyVehicle,
                            PhotoOfEmptyVehicle = g.PhotoOfEmptyVehicle,
                            PhotoOfVehicleNo = g.PhotoOfVehicleNo,
                            PhotoOfMaterial = g.PhotoOfMaterial,
                            EmployeeName = g.EmployeeName,
                            DepartmentName = g.DepartmentName,
                            Observation = g.Observation,
                            ArInvoiceNo = g.ArInvoiceNo,
                            CustomerName = g.CustomerName,
                            DestinationType = g.DestinationType,
                            DestinationName = g.DestinationName,
                            OutTime = g.OutTime,
                            IsActive = g.IsActive,
                            CreatedAt = g.CreatedDate,
                            UpdatedAt = g.UpdatedDate ?? g.CreatedDate,
                            Remark = g.Remark
                        };

            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => 
                    (x.GatePassNo != null && x.GatePassNo.ToLower().Contains(search)) || 
                    (x.VehicleNo != null && x.VehicleNo.ToLower().Contains(search)) ||
                    (x.DriverName != null && x.DriverName.ToLower().Contains(search)) ||
                    (x.TransporterName != null && x.TransporterName.ToLower().Contains(search)));
            }

            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();

                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Gate Entry Empty Vehicle Pickup List");
                     
                    worksheet.Cell(1, 1).Value = "Gate Pass No";
                    worksheet.Cell(1, 2).Value = "Doc Date";
                    worksheet.Cell(1, 3).Value = "Vehicle No";
                    worksheet.Cell(1, 4).Value = "Driver Name";
                    worksheet.Cell(1, 5).Value = "Transporter Name";
                    worksheet.Cell(1, 6).Value = "Branch";
                    worksheet.Cell(1, 7).Value = "In Time";
                    worksheet.Cell(1, 8).Value = "Out Time";
                    worksheet.Cell(1, 9).Value = "Status";

                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.GatePassNo;
                        worksheet.Cell(row, 2).Value = item.DocDate?.ToString("dd/MM/yyyy") ?? "";
                        worksheet.Cell(row, 3).Value = item.VehicleNo;
                        worksheet.Cell(row, 4).Value = item.DriverName;
                        worksheet.Cell(row, 5).Value = item.TransporterName;
                        worksheet.Cell(row, 6).Value = item.BranchName;
                        worksheet.Cell(row, 7).Value = item.InTime;
                        worksheet.Cell(row, 8).Value = item.OutTime;
                        worksheet.Cell(row, 9).Value = item.IsActive ? "Active" : "Inactive";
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
            
            return await PagedList<GateEntryEmptyVehiclePickupDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }

        public async Task<GateEntryEmptyVehiclePickupDto> GetGateEntryEmptyVehiclePickupById(int id)
        {
            var result = await (from g in _context.GateEntryEmptyVehiclePickup
                         join b in _context.Branch on g.BrId equals b.BrId
                         join t in _context.Transporter on g.TransporterId equals t.TransporterId
                         where g.GateEntryEmptyVehiclePickupId == id && g.IsActive == true
                         select new GateEntryEmptyVehiclePickupDto
                         {
                            GateEntryEmptyVehiclePickupId = g.GateEntryEmptyVehiclePickupId,
                            BrId = g.BrId,
                            TransporterId = g.TransporterId,
                            Series = g.Series,
                            GatePassNo = g.GatePassNo,
                            DocDate = g.DocDate,
                            InTime = g.InTime,
                            BranchName = b.BranchName,
                            TransporterName = t.TransporterName,
                            VehicleNo = g.VehicleNo,
                            GstNo = g.GstNo,
                            DriverName = g.DriverName,
                            DriverContactNo = g.DriverContactNo,
                            GrossWeightOfVehicle = g.GrossWeightOfVehicle,
                            GrWtOfEmptyVehicle = g.GrWtOfEmptyVehicle,
                            PhotoOfEmptyVehicle = g.PhotoOfEmptyVehicle,
                            PhotoOfVehicleNo = g.PhotoOfVehicleNo,
                            PhotoOfMaterial = g.PhotoOfMaterial,
                            EmployeeName = g.EmployeeName,
                            DepartmentName = g.DepartmentName,
                            Observation = g.Observation,
                            ArInvoiceNo = g.ArInvoiceNo,
                            CustomerName = g.CustomerName,
                            DestinationType = g.DestinationType,
                            DestinationName = g.DestinationName,
                            OutTime = g.OutTime,
                            IsActive = g.IsActive,
                            CreatedAt = g.CreatedDate,
                            UpdatedAt = g.UpdatedDate ?? g.CreatedDate,
                            Remark = g.Remark
                         }).FirstOrDefaultAsync();
            
            return result;
        
        }

        public async Task<GateEntryEmptyVehiclePickup?> GetGateEntryEmptyVehiclePickupMasterById(int id)
        {
            return await _context.GateEntryEmptyVehiclePickup
                .SingleOrDefaultAsync(x => x.GateEntryEmptyVehiclePickupId == id && x.IsActive == true);
        }

        public void AddGateEntryEmptyVehiclePickup(GateEntryEmptyVehiclePickupDto gateEntryDto)
        {
            var gateEntry = _mapper.Map<GateEntryEmptyVehiclePickup>(gateEntryDto);
            _context.GateEntryEmptyVehiclePickup.Add(gateEntry);
        }

        public void UpdateGateEntryEmptyVehiclePickup(GateEntryEmptyVehiclePickup gateEntry)
        {
            _context.Entry(gateEntry).State = EntityState.Modified;
        }

        public void DeleteGateEntryEmptyVehiclePickup(GateEntryEmptyVehiclePickup gateEntry)
        {
            gateEntry.IsActive = false;
            _context.Entry(gateEntry).State = EntityState.Modified;
        }

        public async Task<bool> GatePassNoExistsAsync(string gatePassNo)
        {
            return await _context.GateEntryEmptyVehiclePickup
                .AnyAsync(g => g.GatePassNo != null && g.GatePassNo.ToLower() == gatePassNo.ToLower() && g.IsActive == true);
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
