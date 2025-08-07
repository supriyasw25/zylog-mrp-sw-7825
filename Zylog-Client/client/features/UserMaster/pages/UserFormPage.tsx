import React, { useEffect, useState } from "react";
import SelectRS from "react-select";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CircularProgress } from "@mui/material";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useUser, useUserMutations } from "../hooks/useUserData";
import { userService } from "../services/userService";
import { UserFormData } from "../types/user";
import {
  useCompanyDropdown,
  useWarehouseDropdown,
} from "../hooks/useDropdowns";
import { toast } from "@/hooks/use-toast";
import { useFormValidation } from "@/hooks/useFormValidation";

const UserFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const userId = id ? parseInt(id) : null;
  const { data: userData, isLoading: loadingUser } = useUser(userId);
  const { addUser, updateUser } = useUserMutations();
  const { getFieldRef, validateAndScroll } = useFormValidation();

  // Define schema inside component to access isEdit
  const userSchema = z.object({
    userName: z.string().min(3, "Username must be at least 3 characters"),
    firstName: z.string().min(1, "First name is required"),
    middelName: z.string().optional(),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email format"),
    password: isEdit ? z.string().optional() : z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: isEdit ? z.string().optional() : z.string().min(1, "Confirm password is required"),
    phonenumber: z.string()
      .min(10, "Phone number must be at least 10 digits")
      .max(15, "Phone number must be at most 15 digits")
      .regex(/^[0-9]+$/, "Phone number must contain only digits"),
    location: z.string().optional(),
    profilePicture: z.string().optional(),
    gender: z.string().optional(),
    companyId: z.number().min(1, "Company is required"),
    usertypeId: z.number().min(1, "User type is required"),
    roleIds: z.array(z.number()).min(1, "At least one role is required"),
    department: z.string().optional(),
    designation: z.string().optional(),
    branchIds: z.array(z.number())
      .min(1, "At least one branch is required")
      .refine(arr => arr.every(id => id > 0), {
        message: "Select at least one valid branch",
      }),
    warehouseIds: z.array(z.number())
      .min(1, "At least one warehouse is required")
      .refine(arr => arr.every(id => id > 0), {
        message: "Select at least one valid warehouse",
      }),
    branchNames: z.array(z.string()),
    warehouseNames: z.array(z.string()),
  }).refine((data) => {
    if (!isEdit) {
      return data.password === data.confirmPassword;
    }
    return true;
  }, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
    setValue,
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: isEdit
      ? {
          id: userData?.id ?? undefined,
          userName: "",
          firstName: "",
          middelName: "",
          lastName: "",
          email: "",
          phonenumber: "",
          password: "",
          confirmPassword: "",
          location: "",
          profilePicture: "",
          gender: "",
          companyId: 1,
          usertypeId: 1,
          roleIds: [],
          department: "",
          designation: "",
          branchIds: [],
          warehouseIds: [],
          branchNames: [],
          warehouseNames: [],
        }
      : {
          id: userId ?? undefined,
          userName: "",
          firstName: "",
          middelName: "",
          lastName: "",
          email: "",
          phonenumber: "",
          password: "",
          confirmPassword: "",
          location: "",
          profilePicture: "",
          gender: "",
          companyId: 0,
          usertypeId: 0,
          roleIds: [],
          department: "",
          designation: "",
          branchIds: [],
          warehouseIds: [],
          branchNames: [],
          warehouseNames: [],
        },
  });

  const { data: companies = [] } = useCompanyDropdown();
  const selectedCompanyId = watch("companyId");
  const shouldFetchBranches = selectedCompanyId && selectedCompanyId > 0;
  const [branches, setBranches] = useState<any[]>([]);
  const [branchesLoading, setBranchesLoading] = useState(false);
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [warehousesLoading, setWarehousesLoading] = useState(false);
  const [roles, setRoles] = useState<any[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [userTypes, setUserTypes] = useState<any[]>([]);
  const [userTypesLoading, setUserTypesLoading] = useState(false);

  // Fetch user types for usertypeId dropdown
  useEffect(() => {
    setUserTypesLoading(true);
    userService.getUserTypeDropdown()
      .then(data => setUserTypes(data))
      .catch(() => setUserTypes([]))
      .finally(() => setUserTypesLoading(false));
  }, []);
  // Fetch roles for roleIds dropdown
  useEffect(() => {
    setRolesLoading(true);
    userService.getRoleDropdown()
      .then(data => setRoles(data))
      .catch(() => setRoles([]))
      .finally(() => setRolesLoading(false));
  }, []);

  useEffect(() => {
    setWarehousesLoading(true);
    userService.getWarehouseDropdown()
      .then(data => setWarehouses(data))
      .catch(() => setWarehouses([]))
      .finally(() => setWarehousesLoading(false));
  }, []);

  useEffect(() => {
    if (shouldFetchBranches) {
      setBranchesLoading(true);
      userService.getBranchDropdown(selectedCompanyId)
        .then(data => setBranches(data))
        .catch(() => setBranches([]))
        .finally(() => setBranchesLoading(false));
    } else {
      setBranches([]);
    }
  }, [selectedCompanyId]);

  useEffect(() => {
    if (userData && isEdit) {
      reset({
        ...userData,
        id: userData.id,
        password: "",
        confirmPassword: "",
        companyId: Number(userData.companyId),
        roleIds: userData.roleIds || [],
        branchIds: userData.branchIds || [],
        warehouseIds: userData.warehouseIds || [],
        branchNames: userData.branchNames || [],
        warehouseNames: userData.warehouseNames || [],
      });
    }
  }, [userData, isEdit, reset]);

  const onSubmit = async (form: UserFormData) => {
    console.log('onSubmit called', form);
    // Log form errors for debugging
    console.log('Form errors:', form);
    console.log('Form errors:', errors);
    try {
      if (isEdit) {
        const { password, confirmPassword, ...rest } = form;
        const updatePayload = {
          ...rest,
          id: userData?.id,
          password: password ?? "",
          confirmPassword: confirmPassword ?? "",
        };
        await updateUser.mutateAsync(updatePayload as any);
      } else {
        if (!form.password) {
          toast({
            title: "Password Required",
            description: "Password is required when creating a user.",
            variant: "destructive",
          });
          return;
        }
        await addUser.mutateAsync({ ...form, password: form.password });
      }

      toast({
        title: "Success",
        description: `User ${isEdit ? "updated" : "created"} successfully.`,
      });
      navigate("/users");
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to save user",
        variant: "destructive",
      });
    }
  };

  if (loadingUser && isEdit) {
    return (
      <div className="h-screen flex justify-center items-center bg-gray-100">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className="h-screen bg-zylog-background overflow-hidden">
      <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
      <div className="flex h-screen pt-16">
        <div className="fixed left-0 top-16 bottom-0 z-30">
          <Sidebar />
        </div>
        <div className="flex-1 md:ml-64 overflow-y-auto">
          <div className="p-6 max-w-6xl mx-auto">
            {/* Header and breadcrumb section styled as Company Master */}
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / User Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit User" : "Add New User"}</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    User Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Edit user information" : "Add new user information"}
                  </p>
                </div>
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/users")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            <form
              onSubmit={handleSubmit(onSubmit, (formErrors) => {
                console.log("Form validation failed:", formErrors);
              })}
              className="bg-white border border-gray-300 rounded-xl p-6 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {isEdit && (
                <div>
                  <label className="block text-black font-poppins mb-1">User ID</label>
                  <input
                    value={watch("id") ?? ""}
                    readOnly
                    className="w-full border px-3 py-2 rounded bg-gray-100 text-gray-600"
                  />
                </div>
              )}
                <div>
                  <label className="block text-black font-poppins mb-1">Username <span className="text-red-500">*</span></label>
                  <input {...register("userName")} className={`w-full border mt-2 px-3 py-2 rounded ${errors.userName ? 'border-red-500' : ''}`} placeholder="Enter username" />
                  {errors.userName && <span className="text-red-500 text-sm">{errors.userName.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-black font-poppins mb-1">User Type <span className="text-red-500">*</span></label>
                  <select
                    value={watch("usertypeId")?.toString() || ""}
                    onChange={e => setValue("usertypeId", e.target.value ? Number(e.target.value) : 0)}
                    className={`w-full border px-3 py-2 rounded ${errors.usertypeId ? 'border-red-500' : ''}`}
                    disabled={userTypesLoading}
                  >
                    <option value="">{userTypesLoading ? "Loading user types..." : "Select User Type"}</option>
                    {userTypes.map((ut: any) => (
                      <option key={ut.userTypeId} value={ut.userTypeId}>{ut.userTypeName}</option>
                    ))}
                  </select>
                  {errors.usertypeId && <span className="text-red-500 text-xs font-poppins">{errors.usertypeId.message}</span>}
                </div>
                {/* RoleIds Multi-select Dropdown */}
                <div className="space-y-2">
                
                  <label className="block text-black font-poppins mb-1">Roles <span className="text-red-500">*</span></label>
  <SelectRS
    isMulti
    isDisabled={rolesLoading}
    options={roles.map(r => ({ value: r.roleId, label: r.name }))}
    value={roles.filter(r => (watch("roleIds") || []).includes(r.roleId)).map(r => ({ value: r.roleId, label: r.name }))}
    onChange={selected => setValue("roleIds", selected.map((s: any) => s.value))}
    placeholder={rolesLoading ? "Loading roles..." : roles.length === 0 ? "No roles found" : "Select roles"}
    classNamePrefix="react-select"
  />
                  {errors.roleIds && <span className="text-red-500 text-xs font-poppins">{errors.roleIds.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-black font-poppins mb-1">Company <span className="text-red-500">*</span></label>
                  <Select
                    value={watch("companyId")?.toString() || ""}
                    onValueChange={(value) => {
                      setValue("companyId", Number(value));
                      setValue("branchIds", []);
                    }}
                  >
                    <SelectTrigger className={errors.companyId ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select a company" />
                    </SelectTrigger>
                    <SelectContent>
                      {companies.length > 0 ? (
                        companies.map((c) => (
                          <SelectItem key={c.companyId} value={c.companyId.toString()}>
                            {c.companyName}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-3 py-2 text-gray-400 text-sm">Loading companies...</div>
                      )}
                    </SelectContent>
                  </Select>
                  {errors.companyId && <span className="text-red-500 text-xs font-poppins">{errors.companyId.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-black font-poppins mb-1">Branch <span className="text-red-500">*</span></label>
                  <SelectRS
                    isMulti
                    isDisabled={!shouldFetchBranches || branchesLoading}
                    options={branches.map(b => ({ value: b.brId, label: b.branchName }))}
                    value={branches.filter(b => (watch("branchIds") || []).includes(b.brId)).map(b => ({ value: b.brId, label: b.branchName }))}
                    onChange={selected => setValue("branchIds", selected.map((s: any) => s.value))}
                    placeholder={
                      !shouldFetchBranches ? "Select company first" : branchesLoading ? "Loading branches..." : branches.length === 0 ? "No branches found" : "Select branches"
                    }
                    classNamePrefix="react-select"
                  />
                  {errors.branchIds && <span className="text-red-500 text-xs font-poppins">{errors.branchIds.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-black font-poppins mb-1">Warehouse <span className="text-red-500">*</span></label>
                  <SelectRS
                    isMulti
                    isDisabled={warehousesLoading}
                    options={warehouses.map(w => ({ value: w.warehouseId, label: w.warehouseName }))}
                    value={warehouses.filter(w => (watch("warehouseIds") || []).includes(w.warehouseId)).map(w => ({ value: w.warehouseId, label: w.warehouseName }))}
                    onChange={selected => setValue("warehouseIds", selected.map((s: any) => s.value))}
                    placeholder={
                      warehousesLoading ? "Loading warehouses..." : warehouses.length === 0 ? "No warehouses found" : "Select warehouses"
                    }
                    classNamePrefix="react-select"
                  />
                  {errors.warehouseIds && <span className="text-red-500 text-xs font-poppins">{errors.warehouseIds.message}</span>}
                </div>
               <div><label className="block text-black font-poppins mb-1">First Name <span className="text-red-500">*</span></label><input {...register("firstName")} className={`w-full border px-3 py-2 rounded ${errors.firstName ? 'border-red-500' : ''}`} placeholder="Enter first name" />{errors.firstName && <span className="text-red-500 text-sm">{errors.firstName.message}</span>}</div>
                <div><label>Middle Name</label><input {...register("middelName")} className="w-full border px-3 py-2 rounded" placeholder="Enter middle name" /></div>
               <div><label className="block text-black font-poppins mb-1">Last Name <span className="text-red-500">*</span></label><input {...register("lastName")} className={`w-full border px-3 py-2 rounded ${errors.lastName ? 'border-red-500' : ''}`} placeholder="Enter last name" />{errors.lastName && <span className="text-red-500 text-sm">{errors.lastName.message}</span>}</div>
               <div><label className="block text-black font-poppins mb-1">Email <span className="text-red-500">*</span></label><input {...register("email")} className={`w-full border px-3 py-2 rounded ${errors.email ? 'border-red-500' : ''}`} placeholder="Enter email" />{errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}</div>
                <div>
                  <label>Phone Number <span className="text-red-500">*</span></label>
                  <input {...register("phonenumber")} className={`w-full border px-3 py-2 rounded ${errors.phonenumber ? 'border-red-500' : ''}`} placeholder="Enter phone number" />
                  {errors.phonenumber && <span className="text-red-500 text-sm">{errors.phonenumber.message}</span>}
                </div>
                <div><label>Location</label><input {...register("location")} className="w-full border px-3 py-2 rounded" placeholder="Enter location" /></div>
                {/* <div><label>Profile Picture</label><input {...register("profilePicture")} className="w-full border px-3 py-2 rounded" placeholder="Enter profile picture URL" /></div> */}
                <div><label>Gender</label><select {...register("gender")} className="w-full border px-3 py-2 rounded"><option value="">Select Gender</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option></select></div>
                <div><label>Designation</label><input {...register("designation")} className="w-full border px-3 py-2 rounded" placeholder="Enter designation" /></div>
                <div><label>Department</label><input {...register("department")} className="w-full border px-3 py-2 rounded" placeholder="Enter department" /></div>
               {!isEdit && (
                 <>
                   <div>
                     <label className="block text-black font-poppins mb-1">Password <span className="text-red-500">*</span></label>
                     <input type="password" {...register("password")} className={`w-full border px-3 py-2 rounded ${errors.password ? 'border-red-500' : ''}`} placeholder="Enter password" />
                   </div>
                   <div>
                     <label className="block text-black font-poppins mb-1">Confirm Password <span className="text-red-500">*</span></label>
                     <input type="password" {...register("confirmPassword")} className={`w-full border px-3 py-2 rounded ${errors.confirmPassword ? 'border-red-500' : ''}`} placeholder="Confirm password" />
                     {errors.confirmPassword && <span className="text-red-500 text-sm">{errors.confirmPassword.message}</span>}
                   </div>
                 </>
               )}
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                
                    <button
                  type="button"
                      onClick={() => navigate("/users")}
                  className="w-full md:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                 
                >
                  Cancel
                </button>
                <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : isEdit ? "Update User" : "Create User"}</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserFormPage;