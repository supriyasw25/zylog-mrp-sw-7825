using Zylog_Domain;
using Zylog_Domain.Data;
using Zylog_Domain.Dtos;

using Zylog_Domain.Entities;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using System.Net.Mail;
using System.Text;

namespace Zylog_Web.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AccountController : ControllerBase
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;
        private readonly ITokenService _tokenService;
        private readonly DataContext _context;
        private readonly SmtpSettings _config;
        public AccountController(UserManager<AppUser> userManager, SignInManager<AppUser> signInManager, DataContext context, ITokenService tokenService, IOptions<SmtpSettings> smtpOptions)
        {
            _signInManager = signInManager;
            _tokenService = tokenService;
            _context = context;
            _userManager = userManager;
            _config = smtpOptions.Value;
        }

        [HttpPost("Login")]
        public async Task<object> Login(LoginDto loginDto)
        {

            try
            {
                var userdata = await _context.Users.Where(u => u.UserName == loginDto.Username).FirstOrDefaultAsync();
                if (userdata != null)
                {
                    var result = await _signInManager.CheckPasswordSignInAsync(userdata, loginDto.Password, false);
                    if (!result.Succeeded)
                    {
                        var Data = new[]
                        {
                          new
                          {
                              status = 400,
                              ErrorMessage = "Invalid Login Details!"
                          }
                        };
                        return JsonConvert.SerializeObject(Data);
                    }

                    var generatedToken = await _tokenService.CreateToken(userdata, 7 * 24 * 60);
                    var responseData = new
                    {
                        status = 200,
                        Username = userdata.UserName,
                        FullName = userdata.FirstName + " " + userdata.MiddleName + " " + userdata.LastName,
                        Token = generatedToken,
                        Email = userdata.Email,
                        id = userdata.Id,
                        CompanyId = userdata.CompanyId,
                        Role = (from r in _context.Roles
                                join s in _context.UserRoles
                                on r.Id equals s.RoleId
                                where s.UserId == userdata.Id
                                select new
                                {
                                    RoleName = r.Name
                                }).FirstOrDefault()
                    };
                    return Ok(JsonConvert.SerializeObject(responseData));
                }
                else
                {
                    return new
                    {
                        Status = 400,
                        Message = "Invalid Login Details"
                    };
                }
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpGet("ForgotPassword")]

        public async Task<IActionResult> ForgotPassword(string email)
        {
            if (string.IsNullOrEmpty(email))
            {
                return BadRequest(new { Status = 400, Message = "Email is required." });
            }

            var user = await _context.Users.Where(x => x.Email == email).FirstOrDefaultAsync();
            if (user == null)
            {
                return NotFound(new { Status = 404, Message = "User not found with this email." });
            }
            var token = await _userManager.GeneratePasswordResetTokenAsync(user);

            var tokenBytes = Encoding.UTF8.GetBytes(token);
            var urlSafeToken = WebEncoders.Base64UrlEncode(tokenBytes);
            //var urlSafeToken = CommonMethods.Encoding(token);

            var baseUrl = "http://localhost:4200/";
         

            var resetUrl = $"{baseUrl}change-password/{user.Id}/{urlSafeToken}";

            string emailContent = $@"
    <!DOCTYPE html>
    <html>
    <body>
        <p>Dear {email},</p>
        <p>You've requested to reset your password. Please click the link below:</p>
        <p><a href='{resetUrl}'>Reset Password</a></p>
    </body>
    </html>";

            SendEmail(email, emailContent);

            return Ok(new
            {
                Status = 200,
                Message = "Password reset link has been sent to your email."
            });
        }

        [HttpGet("ResetPassword")]
        public async Task<object> ResetPassword(int UserId, string Token, string NewPassword)
        {
            try
            {
                var tokenBytes = WebEncoders.Base64UrlDecode(Token); // no need for Uri.UnescapeDataString
                var decodedToken = Encoding.UTF8.GetString(tokenBytes);

                var user = await _userManager.Users.FirstOrDefaultAsync(x => x.Id == UserId);
                if (user != null)
                {
                    var result = await _userManager.ResetPasswordAsync(user, decodedToken, NewPassword);
                    if (result.Succeeded)
                    {
                        return new { Status = 200, Message = "Password updated successfully." };
                    }
                    else
                    {
                        return new { Status = 400, Message = "Failed to update password.", Errors = result.Errors };
                    }
                }
                return new { Status = 400, Message = "User not present." };
            }
            catch (FormatException fe)
            {
                return new { Status = 400, Message = "Invalid token format.", Error = fe.Message };
            }
            catch (Exception ex)
            {
                return new { Status = 500, Message = "An error occurred during password reset.", Error = ex.Message };
            }
        }




        private void SendEmail(string Email, string Body)
        {

            using (MailMessage mail = new MailMessage())
            {
                mail.Subject = "Forgot Password";
                mail.Body = Body;
                mail.To.Add(Email);
                mail.IsBodyHtml = true;
                mail.From = new MailAddress(_config.From);
                SmtpClient smtp = new SmtpClient();
                smtp.Port = Convert.ToInt32(_config.Port);
                smtp.Host = _config.Host;
                smtp.EnableSsl = Convert.ToBoolean(_config.EnableSsl);
                smtp.DeliveryMethod = SmtpDeliveryMethod.Network;
                mail.Dispose();
                smtp.Dispose();
            }
        }
    }
}

