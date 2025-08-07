using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;
using ClosedXML.Excel;
using System;
using System.Collections.Generic;
using System.IO;

namespace Zylog_Domain.Repositories
{
    public class ItemRepository : IItem
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public ItemRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetItemMasterListDetails(ParameterParams parameterParams)
        {
            var query = from i in _context.Set<Item>()
                        where i.IsActive == true
                        orderby i.ItemId descending
                        select new ItemDto
                        {
                            ItemId = i.ItemId,
                            CompanyId = i.CompanyId,
                            ItemNo = i.ItemNo,
                            ItemDescription = i.ItemDescription,
                            ForeignName = i.ForeignName,
                            ItemGroup = i.ItemGroup,
                            ItemGrpName = i.ItemGrpName,
                            TaxLiable = i.TaxLiable,
                            PurchasingItem = i.PurchasingItem,
                            SalesItem = i.SalesItem,
                            InventoryItem = i.InventoryItem,
                            DefaultWarehouse = i.DefaultWarehouse,
                            PurchasingUoM = i.PurchasingUoM,
                            ItemsperPurchasingUnit = i.ItemsperPurchasingUnit,
                            MinimumInventoryLevel = i.MinimumInventoryLevel,
                            MaximumInventoryLevel = i.MaximumInventoryLevel,
                            SalesUoM = i.SalesUoM,
                            NoofItemsperSalesUnit = i.NoofItemsperSalesUnit,
                            ValuationMethod = i.ValuationMethod,
                            ManageBatchNo = i.ManageBatchNo,
                            Active = i.Active,
                            ActiveFrom = i.ActiveFrom ?? DateTime.MinValue,
                            ActiveTo = i.ActiveTo ?? DateTime.MinValue,
                            Inactive = i.Inactive,
                            InactiveFrom = i.InactiveFrom ?? DateTime.MinValue,
                            InactiveTo = i.InactiveTo ??   DateTime.MinValue,
                            ItemType = i.ItemType,
                            IssueMethod = i.IssueMethod,
                            InventoryUoM = i.InventoryUoM,
                            PlanningMethod = i.PlanningMethod,
                            ProcurementMethod = i.ProcurementMethod,
                            OrderInterval = i.OrderInterval,
                            OrderMultiple = i.OrderMultiple ?? 0,
                            MinimumOrderQuantity = i.MinimumOrderQuantity ?? 0,
                            LeadTime = i.LeadTime ?? DateTime.MinValue,
                            ChapterID = i.ChapterID ?? 0,
                            HSNCode = i.HSNCode,
                            SUBGROUP = i.SUBGROUP,
                            SubgrpName = i.SubgrpName,
                            UoMFactorinKgs = i.UoMFactorinKgs ?? 0,
                            UoMFactorinSqMeter = i.UoMFactorinSqMeter ?? 0,
                            LENGTH = i.LENGTH,
                            WIDTH = i.WIDTH,
                            THICKNESS = i.THICKNESS ?? 0,
                            InCmgQC = i.InCmgQC,
                            InProcessQC = i.InProcessQC,
                            OutgngQC = i.OutgngQC,
                            GenericName = i.GenericName,
                            SampleSize = i.SampleSize ?? 0,
                            SCRAPITEM = i.SCRAPITEM,
                            QAStatus = i.QAStatus ?? 0,
                            DENSITY = i.DENSITY ?? 0,
                            TEXTURE = i.TEXTURE,
                            IsActive = i.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.ItemNo.ToLower().Contains(search) || x.ItemDescription.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new ClosedXML.Excel.XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Item List");
                    worksheet.Cell(1, 1).Value = "Item No";
                    worksheet.Cell(1, 2).Value = "Description";
                    worksheet.Cell(1, 3).Value = "Foreign Name";
                    worksheet.Cell(1, 4).Value = "Item Group";
                    worksheet.Cell(1, 5).Value = "Item Group Name";
                    worksheet.Cell(1, 6).Value = "Tax Liable";
                    worksheet.Cell(1, 7).Value = "Purchasing Item";
                    worksheet.Cell(1, 8).Value = "Sales Item";
                    worksheet.Cell(1, 9).Value = "Inventory Item";
                    worksheet.Cell(1, 10).Value = "Default Warehouse";
                    worksheet.Cell(1, 11).Value = "Purchasing UoM";
                    worksheet.Cell(1, 12).Value = "Items per Purchasing Unit";
                    worksheet.Cell(1, 13).Value = "Min Inventory Level";
                    worksheet.Cell(1, 14).Value = "Max Inventory Level";
                    worksheet.Cell(1, 15).Value = "Sales UoM";
                    worksheet.Cell(1, 16).Value = "No of Items per Sales Unit";
                    worksheet.Cell(1, 17).Value = "Valuation Method";
                    worksheet.Cell(1, 18).Value = "Manage Batch No";
                    worksheet.Cell(1, 19).Value = "Active";
                    worksheet.Cell(1, 20).Value = "Active From";
                    worksheet.Cell(1, 21).Value = "Active To";
                    worksheet.Cell(1, 22).Value = "Inactive";
                    worksheet.Cell(1, 23).Value = "Inactive From";
                    worksheet.Cell(1, 24).Value = "Inactive To";
                    worksheet.Cell(1, 25).Value = "Item Type";
                    worksheet.Cell(1, 26).Value = "Issue Method";
                    worksheet.Cell(1, 27).Value = "Inventory UoM";
                    worksheet.Cell(1, 28).Value = "Planning Method";
                    worksheet.Cell(1, 29).Value = "Procurement Method";
                    worksheet.Cell(1, 30).Value = "Order Interval";
                    worksheet.Cell(1, 31).Value = "Order Multiple";
                    worksheet.Cell(1, 32).Value = "Min Order Quantity";
                    worksheet.Cell(1, 33).Value = "Lead Time";
                    worksheet.Cell(1, 34).Value = "Chapter ID";
                    worksheet.Cell(1, 35).Value = "HSN Code";
                    worksheet.Cell(1, 36).Value = "SUBGROUP";
                    worksheet.Cell(1, 37).Value = "Subgroup Name";
                    worksheet.Cell(1, 38).Value = "UoM Factor in Kgs";
                    worksheet.Cell(1, 39).Value = "UoM Factor in Sq Meter";
                    worksheet.Cell(1, 40).Value = "LENGTH";
                    worksheet.Cell(1, 41).Value = "WIDTH";
                    worksheet.Cell(1, 42).Value = "THICKNESS";
                    worksheet.Cell(1, 43).Value = "InCmgQC";
                    worksheet.Cell(1, 44).Value = "InProcessQC";
                    worksheet.Cell(1, 45).Value = "OutgngQC";
                    worksheet.Cell(1, 46).Value = "Generic Name";
                    worksheet.Cell(1, 47).Value = "Sample Size";
                    worksheet.Cell(1, 48).Value = "SCRAPITEM";
                    worksheet.Cell(1, 49).Value = "QA Status";
                    worksheet.Cell(1, 50).Value = "DENSITY";
                    worksheet.Cell(1, 51).Value = "TEXTURE";
                    worksheet.Cell(1, 52).Value = "Is Active";
                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.ItemNo;
                        worksheet.Cell(row, 2).Value = item.ItemDescription;
                        worksheet.Cell(row, 3).Value = item.ForeignName;
                        worksheet.Cell(row, 4).Value = item.ItemGroup;
                        worksheet.Cell(row, 5).Value = item.ItemGrpName;
                        worksheet.Cell(row, 6).Value = item.TaxLiable;
                        worksheet.Cell(row, 7).Value = item.PurchasingItem;
                        worksheet.Cell(row, 8).Value = item.SalesItem;
                        worksheet.Cell(row, 9).Value = item.InventoryItem;
                        worksheet.Cell(row, 10).Value = item.DefaultWarehouse;
                        worksheet.Cell(row, 11).Value = item.PurchasingUoM;
                        worksheet.Cell(row, 12).Value = item.ItemsperPurchasingUnit;
                        worksheet.Cell(row, 13).Value = item.MinimumInventoryLevel;
                        worksheet.Cell(row, 14).Value = item.MaximumInventoryLevel;
                        worksheet.Cell(row, 15).Value = item.SalesUoM;
                        worksheet.Cell(row, 16).Value = item.NoofItemsperSalesUnit;
                        worksheet.Cell(row, 17).Value = item.ValuationMethod;
                        worksheet.Cell(row, 18).Value = item.ManageBatchNo;
                        worksheet.Cell(row, 19).Value = item.Active;
                        worksheet.Cell(row, 20).Value = item.ActiveFrom;
                        worksheet.Cell(row, 21).Value = item.ActiveTo;
                        worksheet.Cell(row, 22).Value = item.Inactive;
                        worksheet.Cell(row, 23).Value = item.InactiveFrom;
                        worksheet.Cell(row, 24).Value = item.InactiveTo;
                        worksheet.Cell(row, 25).Value = item.ItemType;
                        worksheet.Cell(row, 26).Value = item.IssueMethod;
                        worksheet.Cell(row, 27).Value = item.InventoryUoM;
                        worksheet.Cell(row, 28).Value = item.PlanningMethod;
                        worksheet.Cell(row, 29).Value = item.ProcurementMethod;
                        worksheet.Cell(row, 30).Value = item.OrderInterval;
                        worksheet.Cell(row, 31).Value = item.OrderMultiple;
                        worksheet.Cell(row, 32).Value = item.MinimumOrderQuantity;
                        worksheet.Cell(row, 33).Value = item.LeadTime;
                        worksheet.Cell(row, 34).Value = item.ChapterID;
                        worksheet.Cell(row, 35).Value = item.HSNCode;
                        worksheet.Cell(row, 36).Value = item.SUBGROUP;
                        worksheet.Cell(row, 37).Value = item.SubgrpName;
                        worksheet.Cell(row, 38).Value = item.UoMFactorinKgs;
                        worksheet.Cell(row, 39).Value = item.UoMFactorinSqMeter;
                        worksheet.Cell(row, 40).Value = item.LENGTH;
                        worksheet.Cell(row, 41).Value = item.WIDTH;
                        worksheet.Cell(row, 42).Value = item.THICKNESS;
                        worksheet.Cell(row, 43).Value = item.InCmgQC;
                        worksheet.Cell(row, 44).Value = item.InProcessQC;
                        worksheet.Cell(row, 45).Value = item.OutgngQC;
                        worksheet.Cell(row, 46).Value = item.GenericName;
                        worksheet.Cell(row, 47).Value = item.SampleSize;
                        worksheet.Cell(row, 48).Value = item.SCRAPITEM;
                        worksheet.Cell(row, 49).Value = item.QAStatus;
                        worksheet.Cell(row, 50).Value = item.DENSITY;
                        worksheet.Cell(row, 51).Value = item.TEXTURE;
                        worksheet.Cell(row, 52).Value = item.IsActive ? "Yes" : "No";
                        row++;
                    }
                    worksheet.Columns().AdjustToContents();
                    using (var stream = new System.IO.MemoryStream())
                    {
                        workbook.SaveAs(stream);
                        return stream.ToArray();
                    }
                }
            }
            return await PagedList<ItemDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddItemMaster(ItemDto itemDto)
        {
            var item = _mapper.Map<Item>(itemDto);
            
            _context.Set<Item>().Add(item);
        }
        public void DeleteItemMaster(Item itemMaster)
        {
            itemMaster.IsActive = false;
            _context.Entry(itemMaster).State = EntityState.Modified;
        }
        public async Task<Item> GetItemMasterById(int id)
        {
            //return await _context.Set<Item>().SingleOrDefaultAsync(x => x.ItemId == id && x.IsActive == true);
            var itemmaster = await _context.Item
             .SingleOrDefaultAsync(x => x.ItemId == id && x.IsActive == true);
            return itemmaster;
        }

        public async Task<ItemDto> GetItemById(int id)
        {
           return await (from b in _context.Set<Item>()
              join c in _context.Company on b.CompanyId equals c.CompanyId
              where b.ItemId == id && b.IsActive
              select new ItemDto
              {
                  ItemId = b.ItemId,
                  CompanyId = b.CompanyId,
                  CompanyName = c.CompanyName, // 👈 Add this in your DTO
                  ItemNo = b.ItemNo,
                  ItemDescription = b.ItemDescription,
                  ForeignName = b.ForeignName,
                  ItemGroup = b.ItemGroup,
                  ItemGrpName = b.ItemGrpName,
                  TaxLiable = b.TaxLiable,
                  PurchasingItem = b.PurchasingItem,
                  SalesItem = b.SalesItem,
                  InventoryItem = b.InventoryItem,
                  DefaultWarehouse = b.DefaultWarehouse,
                  PurchasingUoM = b.PurchasingUoM,
                  ItemsperPurchasingUnit = b.ItemsperPurchasingUnit,
                  MinimumInventoryLevel = b.MinimumInventoryLevel,
                  MaximumInventoryLevel = b.MaximumInventoryLevel,
                  SalesUoM = b.SalesUoM,
                  NoofItemsperSalesUnit = b.NoofItemsperSalesUnit,
                  ValuationMethod = b.ValuationMethod,
                  ManageBatchNo = b.ManageBatchNo,
                  Active = b.Active,
                  ActiveFrom = b.ActiveFrom ?? DateTime.MinValue,
                  ActiveTo = b.ActiveTo ?? DateTime.MinValue,
                  Inactive = b.Inactive,
                  InactiveFrom = b.InactiveFrom ?? DateTime.MinValue,
                  InactiveTo = b.InactiveTo ?? DateTime.MinValue,
                  ItemType = b.ItemType,
                  IssueMethod = b.IssueMethod,
                  InventoryUoM = b.InventoryUoM,
                  PlanningMethod = b.PlanningMethod,
                  ProcurementMethod = b.ProcurementMethod,
                  OrderInterval = b.OrderInterval,
                  OrderMultiple = b.OrderMultiple ?? 0,
                  MinimumOrderQuantity = b.MinimumOrderQuantity ?? 0,
                  LeadTime = b.LeadTime ?? DateTime.MinValue,
                  ChapterID = b.ChapterID ?? 0,
                  HSNCode = b.HSNCode,
                  SUBGROUP = b.SUBGROUP,
                  SubgrpName = b.SubgrpName,
                  UoMFactorinKgs = b.UoMFactorinKgs ?? 0,
                  UoMFactorinSqMeter = b.UoMFactorinSqMeter ?? 0,
                  LENGTH = b.LENGTH,
                  WIDTH = b.WIDTH,
                  THICKNESS = b.THICKNESS ?? 0,
                  InCmgQC = b.InCmgQC,
                  InProcessQC = b.InProcessQC,
                  OutgngQC = b.OutgngQC,
                  GenericName = b.GenericName,
                  SampleSize = b.SampleSize ?? 0,
                  SCRAPITEM = b.SCRAPITEM,
                  QAStatus = b.QAStatus ?? 0,
                  DENSITY = b.DENSITY ?? 0,
                  TEXTURE = b.TEXTURE,
                  IsActive = b.IsActive
              }).SingleOrDefaultAsync();

        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateItemMaster(Item item)
        {
            _context.Entry(item).State = EntityState.Modified;
        }

        public async Task<List<ItemBatchMapping>> GetPreviewByBatchAsync(string batchNumber)
        {
            return await _context.ItemBatchMapping
                .Where(x => x.BatchNumber == batchNumber)
                .ToListAsync();
        }

        public async Task<(int totalCount, int validCount, int errorCount)> ValidateBatchAsync(string batchNumber)
        {
            var records = await _context.ItemBatchMapping
                .Where(x => x.BatchNumber == batchNumber)
                .ToListAsync();

            int validCount = 0, errorCount = 0;

            foreach (var record in records)
            {
                if (string.IsNullOrWhiteSpace(record.ItemNo))
                {
                    record.IsValid = false;
                    record.ErrorMessage = "Item code is required.";
                    errorCount++;
                }
                else
                {
                    record.IsValid = true;
                    record.ErrorMessage = "";
                    validCount++;
                }
            }

            int totalCount = records.Count;

            var header = await _context.ItemBatchHeader.FirstOrDefaultAsync(x => x.BatchNumber == batchNumber);
            if (header != null)
            {
                header.TotalRecords = totalCount;
                header.ValidRecords = validCount;
                header.ErrorRecords = errorCount;
            }

            await _context.SaveChangesAsync();

            return (totalCount, validCount, errorCount);
        }

        public async Task<byte[]> ExportBatchAsync(string batchNumber)
        {
            var records = await _context.ItemBatchMapping
                .Where(x => x.BatchNumber == batchNumber)
                .ToListAsync();

            using var workbook = new XLWorkbook();
            var worksheet = workbook.Worksheets.Add("Batch Export");
            string[] headers = new[]
            {
                "ItemNo", "ItemDescription", "ForeignName", "ItemGroup", "ItemGrpName", "TaxLiable", "PurchasingItem",
                "SalesItem", "InventoryItem", "DefaultWarehouse", "PurchasingUoM", "ItemsperPurchasingUnit",
                "MinimumInventoryLevel", "MaximumInventoryLevel", "SalesUoM", "NoofItemsperSalesUnit",
                "ValuationMethod", "ManageBatchNo", "Active", "ActiveFrom", "ActiveTo", "Inactive", "InactiveFrom", "InactiveTo",
                "ItemType", "IssueMethod", "InventoryUoM", "PlanningMethod", "ProcurementMethod", "OrderInterval",
                "OrderMultiple", "MinimumOrderQuantity", "LeadTime", "ChapterID", "HSNCode", "SUBGROUP", "SubgrpName",
                "UoMFactorinKgs", "UoMFactorinSqMeter", "LENGTH", "WIDTH", "THICKNESS", "InCmgQC", "InProcessQC",
                "OutgngQC", "GenericName", "SampleSize", "SCRAPITEM", "QAStatus", "DENSITY", "TEXTURE", "IsActive",
                "IsValid", "ErrorMessage"
            };
            for (int i = 0; i < headers.Length; i++)
            {
                worksheet.Cell(1, i + 1).Value = headers[i];
            }
            int row = 2;
            foreach (var rec in records)
            {
                int col = 1;
                worksheet.Cell(row, col++).Value = rec.ItemNo;
                worksheet.Cell(row, col++).Value = rec.ItemDescription;
                worksheet.Cell(row, col++).Value = rec.ForeignName;
                worksheet.Cell(row, col++).Value = rec.ItemGroup;
                worksheet.Cell(row, col++).Value = rec.ItemGrpName;
                worksheet.Cell(row, col++).Value = rec.TaxLiable;
                worksheet.Cell(row, col++).Value = rec.PurchasingItem;
                worksheet.Cell(row, col++).Value = rec.SalesItem;
                worksheet.Cell(row, col++).Value = rec.InventoryItem;
                worksheet.Cell(row, col++).Value = rec.DefaultWarehouse;
                worksheet.Cell(row, col++).Value = rec.PurchasingUoM;
                worksheet.Cell(row, col++).Value = rec.ItemsperPurchasingUnit;
                worksheet.Cell(row, col++).Value = rec.MinimumInventoryLevel;
                worksheet.Cell(row, col++).Value = rec.MaximumInventoryLevel;
                worksheet.Cell(row, col++).Value = rec.SalesUoM;
                worksheet.Cell(row, col++).Value = rec.NoofItemsperSalesUnit;
                worksheet.Cell(row, col++).Value = rec.ValuationMethod;
                worksheet.Cell(row, col++).Value = rec.ManageBatchNo;
                worksheet.Cell(row, col++).Value = rec.Active;
                worksheet.Cell(row, col++).Value = rec.ActiveFrom;
                worksheet.Cell(row, col++).Value = rec.ActiveTo;
                worksheet.Cell(row, col++).Value = rec.Inactive;
                worksheet.Cell(row, col++).Value = rec.InactiveFrom;
                worksheet.Cell(row, col++).Value = rec.InactiveTo;
                worksheet.Cell(row, col++).Value = rec.ItemType;
                worksheet.Cell(row, col++).Value = rec.IssueMethod;
                worksheet.Cell(row, col++).Value = rec.InventoryUoM;
                worksheet.Cell(row, col++).Value = rec.PlanningMethod;
                worksheet.Cell(row, col++).Value = rec.ProcurementMethod;
                worksheet.Cell(row, col++).Value = rec.OrderInterval;
                worksheet.Cell(row, col++).Value = rec.OrderMultiple;
                worksheet.Cell(row, col++).Value = rec.MinimumOrderQuantity;
                worksheet.Cell(row, col++).Value = rec.LeadTime;
                worksheet.Cell(row, col++).Value = rec.ChapterID;
                worksheet.Cell(row, col++).Value = rec.HSNCode;
                worksheet.Cell(row, col++).Value = rec.SUBGROUP;
                worksheet.Cell(row, col++).Value = rec.SubgrpName;
                worksheet.Cell(row, col++).Value = rec.UoMFactorinKgs;
                worksheet.Cell(row, col++).Value = rec.UoMFactorinSqMeter;
                worksheet.Cell(row, col++).Value = rec.LENGTH;
                worksheet.Cell(row, col++).Value = rec.WIDTH;
                worksheet.Cell(row, col++).Value = rec.THICKNESS;
                worksheet.Cell(row, col++).Value = rec.InCmgQC;
                worksheet.Cell(row, col++).Value = rec.InProcessQC;
                worksheet.Cell(row, col++).Value = rec.OutgngQC;
                worksheet.Cell(row, col++).Value = rec.GenericName;
                worksheet.Cell(row, col++).Value = rec.SampleSize;
                worksheet.Cell(row, col++).Value = rec.SCRAPITEM;
                worksheet.Cell(row, col++).Value = rec.QAStatus;
                worksheet.Cell(row, col++).Value = rec.DENSITY;
                worksheet.Cell(row, col++).Value = rec.TEXTURE;
                worksheet.Cell(row, col++).Value = 1;
                worksheet.Cell(row, col++).Value = rec.IsValid ? "Valid" : "Error";
                worksheet.Cell(row, col++).Value = rec.ErrorMessage;
                row++;
            }
            using var stream = new MemoryStream();
            workbook.SaveAs(stream);
            stream.Seek(0, SeekOrigin.Begin);
            return stream.ToArray();
        }

        public async Task<bool> DeleteBatchAsync(string batchNumber)
        {
            var header = await _context.ItemBatchHeader
                .FirstOrDefaultAsync(x => x.BatchNumber == batchNumber);
            var records = _context.ItemBatchMapping
                .Where(x => x.BatchNumber == batchNumber);

            if (header != null)
                _context.ItemBatchHeader.Remove(header);
            _context.ItemBatchMapping.RemoveRange(records);

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ProcessBatchAsync(string batchNumber, int userId)
        {
            var validRecords = await _context.ItemBatchMapping
                .Where(x => x.BatchNumber == batchNumber && x.IsValid && !x.IsProcessed)
                .ToListAsync();

            var itemEntities = validRecords.Select(r => new Item
            {
                CompanyId = r.CompanyId,
                ItemNo = r.ItemNo,
                ItemDescription = r.ItemDescription,
                ForeignName = r.ForeignName,
                ItemGroup = r.ItemGroup ?? 0,
                ItemGrpName = r.ItemGrpName,
                TaxLiable = r.TaxLiable,
                PurchasingItem = r.PurchasingItem,
                SalesItem = r.SalesItem,
                InventoryItem = r.InventoryItem,
                DefaultWarehouse = r.DefaultWarehouse,
                PurchasingUoM = r.PurchasingUoM,
                ItemsperPurchasingUnit = r.ItemsperPurchasingUnit ?? 0,
                MinimumInventoryLevel = r.MinimumInventoryLevel ?? 0,
                MaximumInventoryLevel = r.MaximumInventoryLevel ?? 0,
                SalesUoM = r.SalesUoM,
                NoofItemsperSalesUnit = r.NoofItemsperSalesUnit,
                ValuationMethod = r.ValuationMethod,
                ManageBatchNo = r.ManageBatchNo,
                Active = r.Active,
                ActiveFrom = r.ActiveFrom,
                ActiveTo = r.ActiveTo,
                Inactive = r.Inactive,
                InactiveFrom = r.InactiveFrom,
                InactiveTo = r.InactiveTo,
                ItemType = r.ItemType,
                IssueMethod = r.IssueMethod,
                InventoryUoM = r.InventoryUoM,
                PlanningMethod = r.PlanningMethod,
                ProcurementMethod = r.ProcurementMethod,
                OrderInterval = r.OrderInterval,
                OrderMultiple = r.OrderMultiple,
                MinimumOrderQuantity = r.MinimumOrderQuantity,
                LeadTime = r.LeadTime,
                ChapterID = r.ChapterID,
                HSNCode = r.HSNCode,
                SUBGROUP = r.SUBGROUP,
                SubgrpName = r.SubgrpName,
                UoMFactorinKgs = r.UoMFactorinKgs,
                UoMFactorinSqMeter = r.UoMFactorinSqMeter,
                LENGTH = r.LENGTH,
                WIDTH = r.WIDTH,
                THICKNESS = r.THICKNESS,
                InCmgQC = r.InCmgQC,
                InProcessQC = r.InProcessQC,
                OutgngQC = r.OutgngQC,
                GenericName = r.GenericName,
                SampleSize = r.SampleSize,
                SCRAPITEM = r.SCRAPITEM,
                QAStatus = r.QAStatus,
                DENSITY = r.DENSITY,
                TEXTURE = r.TEXTURE,
                CreatedBy = userId,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            }).ToList();

            await _context.Item.AddRangeAsync(itemEntities);

            foreach (var record in validRecords)
            {
                record.IsProcessed = true;
            }

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteItemBatchByIdAsync(int itemBatchId)
        {
            var record = await _context.ItemBatchMapping.FindAsync(itemBatchId);
            if (record == null)
                return false;
            _context.ItemBatchMapping.Remove(record);
            await _context.SaveChangesAsync();
            return true;
        }
    }
} 