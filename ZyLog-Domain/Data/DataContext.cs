using DocumentFormat.OpenXml;
using DocumentFormat.OpenXml.Vml.Office;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Emit;
using Zylog_Domain.Entities;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.DropdownMasters;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Model.UnloadingSlips;


namespace Zylog_Domain.Data
{
    public class DataContext : IdentityDbContext<AppUser, AppRole, int,
    IdentityUserClaim<int>, AppUserRole, IdentityUserLogin<int>,
    IdentityRoleClaim<int>, IdentityUserToken<int>>
    {
        private readonly IDateTime _dateTime;
        private readonly ICurrentUserService _currentUserService;
        IHttpContextAccessor _httpContextAccessor;

        public DataContext(DbContextOptions options, IHttpContextAccessor httpContextAccessor, ICurrentUserService currentUserService, IDateTime dateTime)
        : base(options)
        {
            _currentUserService = currentUserService;
            _dateTime = dateTime;
            _httpContextAccessor = httpContextAccessor;
        }
        public DbSet<Company> Company { get; set; }
        public DbSet<Branch> Branch { get; set; }
        public DbSet<BranchLocation> BranchLocation { get; set; }
        public DbSet<FaultType> FaultType { get; set; }
        public DbSet<Machine> Machine { get; set; }
        public DbSet<Reason> Reason { get; set; }
        public DbSet<Shift> Shift { get; set; }
        public DbSet<Pallet> Pallet { get; set; }
        public DbSet<Mold> Mold { get; set; }
        public DbSet<Location> Location { get; set; }
        public DbSet<Warehouse> Warehouse { get; set; }
        public DbSet<Alarm> Alarm { get; set; }
        public DbSet<StageCycleTime> StageCycleTime { get; set; }
        public DbSet<PackingConsumable> PackingConsumable { get; set; }
        public DbSet<Marking> Marking { get; set; }
        public DbSet<DispatchLocation> DispatchLocation { get; set; }
        public DbSet<Item> Item { get; set; }
        public DbSet<BOM> BOM { get; set; }
        public DbSet<StandardNesting> StandardNesting { get; set; }
        public DbSet<QualityChecklistHeader> QualityChecklistHeader { get; set; }
        public DbSet<QualityChecklistLines> QualityChecklistLines { get; set; }
        public DbSet<ItemLocation> ItemLocation { get; set; }
        public DbSet<PMChecklistHeader> PMChecklistHeader { get; set; }
        public DbSet<PMChecklistLines> PMChecklistLines { get; set; }
        public DbSet<PMCheckSheetEntry> PMCheckSheetEntries { get; set; }
        public DbSet<Menu> Menu { get; set; }
        public DbSet<UserType> UserType { get; set; }
        public DbSet<RoleMenuMapping> RoleMenuMapping { get; set; }
        public DbSet<UserBranchMapping> UserBranchMappings { get; set; }
        public DbSet<UserWarehouseMapping> UserWarehouseMappings { get; set; }
        public DbSet<EnumMaster> Enum { get; set; }
        public DbSet<ItemBatchMapping> ItemBatchMapping { get; set; }
        public DbSet<ItemBatchHeader> ItemBatchHeader { get; set; }
        public DbSet<GateEntryMatInward> GateEntryMatInward { get; set; }
        public DbSet<GateEntryMatInwardItem> GateEntryMatInwardItem { get; set; }
        public DbSet<GateEntryEmptyVehiclePickup> GateEntryEmptyVehiclePickup { get; set; }
        public DbSet<GateEntryOutwardForGoods> GateEntryOutwardForGoods { get; set; }
        public DbSet<GateEntryOutwardForGoodsItem> GateEntryOutwardForGoodsItem { get; set; }
        public DbSet<Transporter> Transporter { get; set; }
        public DbSet<Department> Department { get; set; }
        public DbSet<UnloadingSlip> UnloadingSlip { get; set; }
        
        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<AppUser>()
            .HasMany(ur => ur.UserRoles)
            .WithOne(u => u.User)
            .HasForeignKey(ur => ur.UserId)
            .IsRequired();

            builder.Entity<AppRole>()
                .HasMany(ur => ur.UserRoles)
                .WithOne(r => r.Role)
                .HasForeignKey(ur => ur.RoleId)
                .IsRequired();
            builder.Entity<Location>()
    .HasKey(c => c.LocationId);
            builder.Entity<Location>()
    .HasIndex(c => c.LocationCode).IsUnique();
            builder.Entity<Warehouse>()
        .HasKey(w => w.WarehouseId);
            builder.Entity<Company>()
    .HasKey(c => c.CompanyId);
            builder.Entity<Shift>()
 .HasKey(b => b.ShiftId);
            builder.Entity<Branch>()
    .HasKey(b => b.BrId);
            builder.Entity<EnumMaster>()
    .HasKey(b => b.EnumId);
            //    builder.Entity<Branch>()
            //.HasOne(b => b.Company)
            //.WithMany(c => c.Branches)
            //.HasForeignKey(b => b.CompanyId) 
            //.OnDelete(DeleteBehavior.Restrict);
            builder.Entity<FaultType>()
   .HasKey(b => b.FaultId);
            builder.Entity<Machine>()
   .HasKey(b => b.MachineId);
            builder.Entity<Reason>()
   .HasKey(b => b.ReasonId);

            builder.Entity<BranchLocation>()
    .HasKey(b => b.BranchLocationId);

            builder.Entity<Pallet>()
                .HasKey(p => p.PalletId);
            builder.Entity<Mold>()
                .HasKey(m => m.MoldId);
            builder.Entity<Alarm>()
    .HasKey(a => a.AlarmId);
            builder.Entity<Alarm>()
    .HasOne(a => a.Machine)
    .WithMany(m => m.Alarms)
    .HasForeignKey(a => a.MachineId)
    .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<StageCycleTime>()
    .HasKey(s => s.StageId);

            builder.Entity<PackingConsumable>()
    .HasKey(p => p.ConsumbleId);

            builder.Entity<Marking>()
    .HasKey(m => m.MarkingId);

            builder.Entity<DispatchLocation>()
    .HasKey(d => d.DispatchLocationId);

            builder.Entity<Item>()
                .HasKey(i => i.ItemId);
            builder.Entity<BOM>()
                .HasKey(b => b.BomId);
            builder.Entity<BOM>()
                .HasOne(b => b.Item)
                .WithMany(i => i.BOMs)
                .HasForeignKey(b => b.ItemId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<BOM>()
                .HasOne(b => b.ParentItem)
                .WithMany()
                .HasForeignKey(b => b.ParentItemId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<StandardNesting>()
    .HasKey(s => s.NestingId);
            builder.Entity<StandardNesting>()
    .HasOne(s => s.Item)
    .WithMany()
    .HasForeignKey(s => s.ItemId)
    .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<QualityChecklistHeader>()
                .HasKey(h => h.ChecklistHeaderId);
            builder.Entity<QualityChecklistHeader>()
                .HasMany(h => h.QualityChecklistLines)
                .WithOne(l => l.QualityChecklistHeader)
                .HasForeignKey(l => l.ChecklistHeaderId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.Entity<QualityChecklistLines>()
                .HasKey(l => l.ChecklistLineId);
            builder.Entity<ItemLocation>()
                .HasKey(il => il.ItemLocationId);
            builder.Entity<ItemLocation>()
                .HasOne(il => il.Branch)
                .WithMany()
                .HasForeignKey(il => il.BranchId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<ItemLocation>()
                .HasOne(il => il.Company)
                .WithMany()
                .HasForeignKey(il => il.CompanyId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<ItemLocation>()
                .HasOne(il => il.Item)
                .WithMany()
                .HasForeignKey(il => il.ItemId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<PMChecklistHeader>()
                .HasKey(h => h.PMChecklistId);
            builder.Entity<PMChecklistHeader>()
                .HasMany(h => h.PMChecklistLines)
                .WithOne(l => l.PMChecklistHeader)
                .HasForeignKey(l => l.PMChecklistId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.Entity<PMChecklistLines>()
                .HasKey(l => l.PMChecklistlineId);
            builder.Entity<PMCheckSheetEntry>()
    .HasKey(e => e.PMEntryId);
            builder.Entity<PMCheckSheetEntry>()
                .HasOne(e => e.PMChecklistHeader)
                .WithMany(h => h.PMCheckSheetEntries)
                .HasForeignKey(e => e.PMChecklistId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<PMCheckSheetEntry>()
                .HasOne(e => e.Machine)
                .WithMany(m => m.PMCheckSheetEntries)
                .HasForeignKey(e => e.MachineId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Ignore<MarkupCompatibilityAttributes>();
            builder.Ignore<OpenXmlElement>();
            builder.Ignore<DocumentFormat.OpenXml.Wordprocessing.Paragraph>();
            builder.Ignore<DocumentFormat.OpenXml.Wordprocessing.Table>();
            builder.Ignore<DocumentFormat.OpenXml.Wordprocessing.Run>();
            builder.Entity<Menu>()
                .HasKey(h => h.MenuId);
            builder.Entity<UserType>(entity =>
            {

                entity.HasKey(h => h.UserTypeId);
                entity.HasMany(h => h.AppUsers)
                      .WithOne(u => u.UserType)
                      .HasForeignKey(u => u.UsertypeId)
                      .OnDelete(DeleteBehavior.Restrict);
            });
            builder.Entity<RoleMenuMapping>(entity =>
            {
                entity.HasKey(rmm => rmm.RoleMenuMappingId);
                //entity.HasOne(rmm => rmm.Menu)
                //      .WithMany()
                //      .HasForeignKey(rmm => rmm.MenuId)
                //      .OnDelete(DeleteBehavior.Restrict);



                //entity.HasOne(rmm => rmm.AppRole)
                //      .WithMany()
                //      .HasForeignKey(rmm => rmm.RoleId)
                //      .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(rmm => rmm.AppRole)
         .WithMany(ar => ar.RoleMenuMapping) // ✅ Fix here
         .HasForeignKey(rmm => rmm.RoleId)
         .OnDelete(DeleteBehavior.Restrict);
            });
            builder.Entity<UserBranchMapping>(entity =>
            {
                entity.HasKey(e => e.UserBranchMappingId);

                entity.HasOne(e => e.User)
                      .WithMany()
                      .HasForeignKey(e => e.UserId);

                entity.HasOne(e => e.Branch)
                      .WithMany()
                      .HasForeignKey(e => e.BranchId);

            });

            builder.Entity<UserWarehouseMapping>(entity =>
            {
                entity.HasKey(e => e.UserWarehouseMappingId);

                entity.HasOne(e => e.User)
                      .WithMany()
                      .HasForeignKey(e => e.UserId);

                entity.HasOne(e => e.Warehouse)
                      .WithMany()
                      .HasForeignKey(e => e.WarehouseId)
                      .OnDelete(DeleteBehavior.Restrict);
            });
            
            builder.Entity<ItemBatchMapping>()
                .HasKey(e => e.ItemBatchId);

            // GateEntryMatInward
            builder.Entity<GateEntryMatInward>()
                .HasKey(g => g.GateEntryMatInwardId);
            builder.Entity<GateEntryMatInward>()
                .HasOne(g => g.Branch)
                .WithMany()
                .HasForeignKey(g => g.BrId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<GateEntryMatInward>()
                .HasOne(g => g.Department)
                .WithMany()
                .HasForeignKey(g => g.DepartmentId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<GateEntryMatInward>()
                .HasOne(g => g.Transporter)
                .WithMany()
                .HasForeignKey(g => g.TransporterId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<GateEntryMatInward>()
                .HasMany(g => g.Items)
                .WithOne(i => i.GateEntryMatInward)
                .HasForeignKey(i => i.GateEntryMatInwardId)
                .OnDelete(DeleteBehavior.Cascade);

            // GateEntryMatInwardItem
            builder.Entity<GateEntryMatInwardItem>()
                .HasKey(i => i.GateEntryMatInwardItemId);
            builder.Entity<GateEntryMatInwardItem>()
                .HasOne(i => i.GateEntryMatInward)
                .WithMany(g => g.Items)
                .HasForeignKey(i => i.GateEntryMatInwardId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.Entity<GateEntryMatInwardItem>()
                .HasOne(i => i.Item)
                .WithMany(item => item.GateEntryMatInwardItem)
                .HasForeignKey(i => i.ItemId)
                .OnDelete(DeleteBehavior.Restrict);

            // GateEntryEmptyVehiclePickup
            builder.Entity<GateEntryEmptyVehiclePickup>()
                .HasKey(g => g.GateEntryEmptyVehiclePickupId);
            builder.Entity<GateEntryEmptyVehiclePickup>()
                .HasOne(g => g.Branch)
                .WithMany()
                .HasForeignKey(g => g.BrId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<GateEntryEmptyVehiclePickup>()
                .HasOne(g => g.Transporter)
                .WithMany()
                .HasForeignKey(g => g.TransporterId)
                .OnDelete(DeleteBehavior.Restrict);

            // GateEntryOutwardForGoods
            builder.Entity<GateEntryOutwardForGoods>()
                .HasKey(g => g.GateEntryOutwardForGoodsId);
            builder.Entity<GateEntryOutwardForGoods>()
                .HasOne(g => g.Branch)
                .WithMany()
                .HasForeignKey(g => g.BrId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<GateEntryOutwardForGoods>()
                .HasOne(g => g.Department)
                .WithMany()
                .HasForeignKey(g => g.DepartmentId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<GateEntryOutwardForGoods>()
                .HasOne(g => g.Transporter)
                .WithMany()
                .HasForeignKey(g => g.TransporterId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<GateEntryOutwardForGoods>()
                .HasMany(g => g.Items)
                .WithOne(i => i.GateEntryOutwardForGoods)
                .HasForeignKey(i => i.GateEntryOutwardForGoodsId)
                .OnDelete(DeleteBehavior.Cascade);

            // GateEntryOutwardForGoodsItem
            builder.Entity<GateEntryOutwardForGoodsItem>()
                .HasKey(i => i.GateEntryOutwardForGoodsItemId);
            builder.Entity<GateEntryOutwardForGoodsItem>()
                .HasOne(i => i.GateEntryOutwardForGoods)
                .WithMany(g => g.Items)
                .HasForeignKey(i => i.GateEntryOutwardForGoodsId)
                .OnDelete(DeleteBehavior.Cascade);
            builder.Entity<GateEntryOutwardForGoodsItem>()
                .HasOne(i => i.Item)
                .WithMany(item => item.GateEntryOutwardForGoodsItem)
                .HasForeignKey(i => i.ItemId)
                .OnDelete(DeleteBehavior.Restrict);

            // Department
            builder.Entity<Department>()
                .HasKey(d => d.DepartmentId);
            builder.Entity<Department>()
                .HasMany(d => d.GateEntryMatInwards)
                .WithOne(g => g.Department)
                .HasForeignKey(g => g.DepartmentId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<Department>()
                .HasMany(d => d.GateEntryOutwardForGoods)
                .WithOne(g => g.Department)
                .HasForeignKey(g => g.DepartmentId)
                .OnDelete(DeleteBehavior.Restrict);

            // Transporter
            builder.Entity<Transporter>()
                .HasKey(t => t.TransporterId);
            builder.Entity<Transporter>()
                .HasMany(t => t.GateEntryMatInwards)
                .WithOne(g => g.Transporter)
                .HasForeignKey(g => g.TransporterId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<Transporter>()
                .HasMany(t => t.GateEntryOutwardForGoods)
                .WithOne(g => g.Transporter)
                .HasForeignKey(g => g.TransporterId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<Transporter>()
                .HasMany(t => t.GateEntryEmptyVehiclePickups)
                .WithOne(g => g.Transporter)
                .HasForeignKey(g => g.TransporterId)
                .OnDelete(DeleteBehavior.Restrict);

            // UnloadingSlip
            builder.Entity<UnloadingSlip>()
                .HasKey(u => u.UnloadingSlipId);
            builder.Entity<UnloadingSlip>()
                .HasOne(u => u.GateEntryMatInward)
                .WithMany(g => g.UnloadingSlips)
                .HasForeignKey(u => u.GateEntryMatInwardId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<UnloadingSlip>()
                .HasOne(u => u.GateEntryMatInwardItem)
                .WithMany(i => i.UnloadingSlips)
                .HasForeignKey(u => u.GateEntryMatInwardItemId)
                .OnDelete(DeleteBehavior.Restrict);
            builder.Entity<UnloadingSlip>()
                .HasOne(u => u.Branch)
                .WithMany(b => b.UnloadingSlips)
                .HasForeignKey(u => u.BranchId)
                .OnDelete(DeleteBehavior.Restrict);


        }
        public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = new CancellationToken())
        {
            int userId = _currentUserService.getUserId();
            foreach (var entry in ChangeTracker.Entries<AuditableEntities>())
            {
                switch (entry.State)
                {
                    case EntityState.Added:
                        entry.Entity.CreatedBy = userId;
                        entry.Entity.CreatedDate = _dateTime.Now;
                        break;

                    case EntityState.Modified:
                        entry.Entity.UpdatedBy = userId;
                        entry.Entity.UpdatedDate = _dateTime.Now;
                        break;
                }
            }

            OnBeforeSaveChanges(userId);
            int result = 0;
            try
            {
                result = await base.SaveChangesAsync(cancellationToken);
            }
            catch (Exception ex)
            {

            }
            ;
            return result;
        }
        private void OnBeforeSaveChanges(int userId)
        {
            ChangeTracker.DetectChanges();
        }
    }
}
