using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Extensions;
using Microsoft.AspNetCore.Http;
using OfficeOpenXml;
using System.IO;
using Zylog_Domain.Data;
using DocumentFormat.OpenXml.InkML;
using Microsoft.EntityFrameworkCore;
using ClosedXML.Excel;
using Zylog_Domain.Model.Masters;

namespace Zylog_Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ItemController : ControllerBase
    {
        private readonly IItem _itemRepository;
        private readonly IMapper _mapper;
        private readonly DataContext _context;
        public ItemController(IItem itemRepository, IMapper mapper, DataContext context)
        {
            _itemRepository = itemRepository;
            _mapper = mapper;
            _context = context;
        }

        [HttpGet("ShowItemMasterList")]
        public async Task<ActionResult> ShowItemMasterList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _itemRepository.GetItemMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"Item_{DateTime.Now:dd/MM/yyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<ItemDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }

        [HttpPost("AddItemMaster")]
        public async Task<ActionResult> AddItemMaster(ItemDto itemDto)
        {
            _itemRepository.AddItemMaster(itemDto);
            if (await _itemRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Item Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowItemMasterDetails/{Id}")]
        public async Task<ActionResult> GetItemDetailsById(int Id)
        {
            return Ok(await _itemRepository.GetItemById(Id));
        }

        [HttpGet("GetItemByDetails/{Id}")]
        public async Task<ActionResult> GetItemByDetails(int Id)
        {
            return Ok(await _itemRepository.GetItemById(Id));
        }

        [HttpPost("UpdateItemMasterDetails")]
        public async Task<ActionResult> UpdateItemDetails(ItemDto itemDto)
        {
            var data = await _itemRepository.GetItemMasterById(itemDto.ItemId);
            _mapper.Map(itemDto, data);
            data.IsActive = true;
            _itemRepository.UpdateItemMaster(data);
            if (await _itemRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Item Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }

        [HttpPost("DeleteItemMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteItemDetails(int Id)
        {
            var data = await _itemRepository.GetItemMasterById(Id);
            _itemRepository.DeleteItemMaster(data);
            if (await _itemRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Item Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
        [HttpPost("ImportItemExcel")]
        public async Task<IActionResult> ImportItemExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");
            ExcelPackage.LicenseContext = LicenseContext.NonCommercial;
            var batchNumber = $"admin-{DateTime.Now:yyyy-MM-dd-HH-mm-ss}";
            int createdBy = User.GetUserId();
            var createdDate = DateTime.Now;
            var imported = new List<ItemBatchMapping>();
            var failedRows = new List<object>();
            int totalRecords = 0; //total count

            using (var stream = new MemoryStream())
            {
                await file.CopyToAsync(stream);
                using (var package = new ExcelPackage(stream))
                {
                    var worksheet = package.Workbook.Worksheets.FirstOrDefault();
                    if (worksheet == null)
                        return BadRequest("No worksheet found in Excel file.");

                    int rowCount = worksheet.Dimension.Rows;

                    for (int row = 2; row <= rowCount; row++)
                    {
                        totalRecords++;

                        try
                        {
                            var itemNo = worksheet.Cells[row, 1].Text?.Trim();
                            var itemDescription = worksheet.Cells[row, 2].Text?.Trim();
                            var foreignName = worksheet.Cells[row, 3].Text?.Trim();
                            var itemGroup = int.TryParse(worksheet.Cells[row, 4].Text?.Trim(), out var ig) ? ig : 0;
                            var itemGrpName = worksheet.Cells[row, 5].Text?.Trim();
                            var taxLiable = worksheet.Cells[row, 6].Text?.Trim();
                            var purchasingItem = worksheet.Cells[row, 7].Text?.Trim();
                            var salesItem = worksheet.Cells[row, 8].Text?.Trim();
                            var inventoryItem = worksheet.Cells[row, 9].Text?.Trim();
                            var defaultWarehouse = worksheet.Cells[row, 10].Text?.Trim();
                            var purchasingUoM = worksheet.Cells[row, 11].Text?.Trim();
                            var itemsperPurchasingUnit = int.TryParse(worksheet.Cells[row, 12].Text?.Trim(), out var ipu) ? ipu : 0;
                            var minimumInventoryLevel = int.TryParse(worksheet.Cells[row, 13].Text?.Trim(), out var minInv) ? minInv : 0;
                            var maximumInventoryLevel = int.TryParse(worksheet.Cells[row, 14].Text?.Trim(), out var maxInv) ? maxInv : 0;
                            var salesUoM = worksheet.Cells[row, 15].Text?.Trim();
                            var noofItemsperSalesUnit = worksheet.Cells[row, 16].Text?.Trim();
                            var valuationMethod = worksheet.Cells[row, 17].Text?.Trim();
                            var manageBatchNo = worksheet.Cells[row, 18].Text?.Trim();
                            var active = worksheet.Cells[row, 19].Text?.Trim();
                            var activeFrom = DateTime.TryParse(worksheet.Cells[row, 20].Text?.Trim(), out var af) ? af : DateTime.MinValue;
                            var activeTo = DateTime.TryParse(worksheet.Cells[row, 21].Text?.Trim(), out var at) ? at : DateTime.MinValue;
                            var inactive = worksheet.Cells[row, 22].Text?.Trim();
                            var inactiveFrom = DateTime.TryParse(worksheet.Cells[row, 23].Text?.Trim(), out var inf) ? inf : DateTime.MinValue;
                            var inactiveTo = DateTime.TryParse(worksheet.Cells[row, 24].Text?.Trim(), out var intv) ? intv : DateTime.MinValue;
                            var itemType = worksheet.Cells[row, 25].Text?.Trim();
                            var issueMethod = worksheet.Cells[row, 26].Text?.Trim();
                            var inventoryUoM = worksheet.Cells[row, 27].Text?.Trim();
                            var planningMethod = worksheet.Cells[row, 28].Text?.Trim();
                            var procurementMethod = worksheet.Cells[row, 29].Text?.Trim();
                            var orderInterval = worksheet.Cells[row, 30].Text?.Trim();
                            var orderMultiple = int.TryParse(worksheet.Cells[row, 31].Text?.Trim(), out var om) ? om : 0;
                            var minimumOrderQuantity = int.TryParse(worksheet.Cells[row, 32].Text?.Trim(), out var moq) ? moq : 0;
                            var leadTime = DateTime.TryParse(worksheet.Cells[row, 33].Text?.Trim(), out var lt) ? lt : DateTime.MinValue;
                            var chapterID = int.TryParse(worksheet.Cells[row, 34].Text?.Trim(), out var cid) ? cid : 0;
                            var hsnCode = worksheet.Cells[row, 35].Text?.Trim();
                            var subGroup = worksheet.Cells[row, 36].Text?.Trim();
                            var subgrpName = worksheet.Cells[row, 37].Text?.Trim();
                            var uomFactorinKgs = decimal.TryParse(worksheet.Cells[row, 38].Text?.Trim(), out var uomkg) ? uomkg : 0;
                            var uomFactorinSqMeter = int.TryParse(worksheet.Cells[row, 39].Text?.Trim(), out var uomsq) ? uomsq : 0;
                            var length = worksheet.Cells[row, 40].Text?.Trim();
                            var width = worksheet.Cells[row, 41].Text?.Trim();
                            var thickness = decimal.TryParse(worksheet.Cells[row, 42].Text?.Trim(), out var thick) ? thick : 0;
                            var inCmgQC = worksheet.Cells[row, 43].Text?.Trim();
                            var inProcessQC = worksheet.Cells[row, 44].Text?.Trim();
                            var outgngQC = worksheet.Cells[row, 45].Text?.Trim();
                            var genericName = worksheet.Cells[row, 46].Text?.Trim();
                            var sampleSize = int.TryParse(worksheet.Cells[row, 47].Text?.Trim(), out var ss) ? ss : 0;
                            var scrapItem = worksheet.Cells[row, 48].Text?.Trim();
                            var qaStatus = int.TryParse(worksheet.Cells[row, 49].Text?.Trim(), out var qa) ? qa : 0;
                            var density = decimal.TryParse(worksheet.Cells[row, 50].Text?.Trim(), out var dens) ? dens : 0;
                            var texture = worksheet.Cells[row, 51].Text?.Trim();

                            var isValid = !string.IsNullOrEmpty(itemNo);
                            var errorMsg = isValid ? "" : "ItemNo is Empty";

                            var dto = new ItemBatchMapping
                            {
                                BatchNumber = batchNumber,
                                UploadedBy = createdBy.ToString(),
                                UploadedOn = createdDate,
                                CreatedBy = createdBy,
                                CreatedDate = createdDate,
                                IsValid = isValid,
                                IsProcessed = false,
                                ErrorMessage = errorMsg,
                                ItemNo = itemNo,
                                ItemDescription = itemDescription,
                                ForeignName = foreignName,
                                ItemGroup = itemGroup,
                                ItemGrpName = itemGrpName,
                                TaxLiable = taxLiable,
                                PurchasingItem = purchasingItem,
                                SalesItem = salesItem,
                                InventoryItem = inventoryItem,
                                DefaultWarehouse = defaultWarehouse,
                                PurchasingUoM = purchasingUoM,
                                ItemsperPurchasingUnit = itemsperPurchasingUnit,
                                MinimumInventoryLevel = minimumInventoryLevel,
                                MaximumInventoryLevel = maximumInventoryLevel,
                                SalesUoM = salesUoM,
                                NoofItemsperSalesUnit = noofItemsperSalesUnit,
                                ValuationMethod = valuationMethod,
                                ManageBatchNo = manageBatchNo,
                                Active = active,
                                ActiveFrom = activeFrom,
                                ActiveTo = activeTo,
                                Inactive = inactive,
                                InactiveFrom = inactiveFrom,
                                InactiveTo = inactiveTo,
                                ItemType = itemType,
                                IssueMethod = issueMethod,
                                InventoryUoM = inventoryUoM,
                                PlanningMethod = planningMethod,
                                ProcurementMethod = procurementMethod,
                                OrderInterval = orderInterval,
                                OrderMultiple = orderMultiple,
                                MinimumOrderQuantity = minimumOrderQuantity,
                                LeadTime = leadTime,
                                ChapterID = chapterID,
                                HSNCode = hsnCode,
                                SUBGROUP = subGroup,
                                SubgrpName = subgrpName,
                                UoMFactorinKgs = uomkg,
                                UoMFactorinSqMeter = uomsq,
                                LENGTH = length,
                                WIDTH = width,
                                THICKNESS = thick,
                                InCmgQC = inCmgQC,
                                InProcessQC = inProcessQC,
                                OutgngQC = outgngQC,
                                GenericName = genericName,
                                SampleSize = sampleSize,
                                SCRAPITEM = scrapItem,
                                QAStatus = qaStatus,
                                DENSITY = dens,
                                TEXTURE = texture,
                                IsActive = true
                            };

                            if (isValid)
                                imported.Add(dto);
                            else
                                failedRows.Add(new { Row = row, Reason = errorMsg });

                            await _context.ItemBatchMapping.AddAsync(dto);
                        }
                        catch (Exception ex)
                        {
                            failedRows.Add(new { Row = row, Reason = "Exception: " + ex.Message });

                            var dto = new ItemBatchMapping
                            {
                                BatchNumber = batchNumber,
                                UploadedBy = createdBy.ToString(),
                                UploadedOn = createdDate,
                                CreatedBy = createdBy,
                                CreatedDate = createdDate,
                                IsValid = false,
                                IsProcessed = false,
                                ErrorMessage = "Exception: " + ex.Message,
                                ItemNo = worksheet.Cells[row, 1].Text?.Trim(),
                                IsActive = true
                            };

                            await _context.ItemBatchMapping.AddAsync(dto);
                        }
                    }
                }
            }

            await _context.ItemBatchHeader.AddAsync(new ItemBatchHeader
            {
                BatchNumber = batchNumber,
                CreatedBy = createdBy.ToString(),
                CreatedDate = createdDate,
                TotalRecords = totalRecords,
                ValidRecords = imported.Count,
                ErrorRecords = failedRows.Count
            });

            var saved = await _itemRepository.SaveAllAsync();

            return Ok(new
            {
                BatchNumber = batchNumber,
                Success = saved,
                TotalRecords = totalRecords,
                SuccessCount = imported.Count,
                FailedCount = failedRows.Count,
                FailedRecords = failedRows
            });
        }

        [HttpGet("GetPreviewByBatch/{batchNumber}")]
        public async Task<IActionResult> GetPreviewByBatch(string batchNumber)
        {
            var previewRecords = await _itemRepository.GetPreviewByBatchAsync(batchNumber);
            return Ok(previewRecords);
        }

        [HttpPost("ValidateBatch/{batchNumber}")]
        public async Task<IActionResult> ValidateBatch(string batchNumber)
        {
            var (totalCount, validCount, errorCount) = await _itemRepository.ValidateBatchAsync(batchNumber);
            return Ok(new { totalCount, validCount, errorCount });
        }

        [HttpGet("ExportBatch/{batchNumber}")]
        public async Task<IActionResult> ExportBatch(string batchNumber)
        {
            var fileBytes = await _itemRepository.ExportBatchAsync(batchNumber);
            return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", $"Batch_{batchNumber}_Export.xlsx");
        }

        [HttpDelete("DeleteBatch/{batchNumber}")]
        public async Task<IActionResult> DeleteBatch(string batchNumber)
        {
            var result = await _itemRepository.DeleteBatchAsync(batchNumber);
            var response = new Zylog_Domain.Dtos.BatchResponseDto
            {
                BatchNumber = batchNumber,
                Status = result ? 200 : 400,
                Message = result ? "Batch deleted successfully." : "Failed to delete batch"
            };
            if (result)
                return Ok(response);
            return BadRequest(response);
        }

        [HttpPost("ProcessBatch/{batchNumber}")]
        public async Task<IActionResult> ProcessBatch(string batchNumber)
        {
            var userId = User.GetUserId();
            var result = await _itemRepository.ProcessBatchAsync(batchNumber, userId);
            var response = new Zylog_Domain.Dtos.BatchResponseDto
            {
                BatchNumber = batchNumber,
                Status = result ? 200 : 400,
                Message = result ? "Batch processed successfully." : "Failed to process batch"
            };
            if (result)
                return Ok(response);
            return BadRequest(response);
        }

        [HttpDelete("DeleteItemBatchById/{itemBatchId}")]
        public async Task<IActionResult> DeleteItemBatchById(int itemBatchId)
        {
            var result = await _itemRepository.DeleteItemBatchByIdAsync(itemBatchId);
            if (result)
                return Ok(new { Status = 200, Message = "Record deleted successfully" });
            return NotFound(new { Status = 404, Message = "Record not found" });
        }
    }
}