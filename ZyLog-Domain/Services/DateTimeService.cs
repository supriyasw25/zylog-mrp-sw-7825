using Zylog_Domain.Interfaces;
using System;
using Ical.Net.DataTypes;

namespace Zylog_Domain.Services
{
    public class DateTimeService : IDateTime
    {
        public DateTime Now => DateTime.Now;
        public DateTime UtcNow => DateTime.UtcNow;
    }
}
