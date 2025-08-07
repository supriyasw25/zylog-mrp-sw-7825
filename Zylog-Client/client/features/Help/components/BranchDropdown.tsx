import React, { useEffect, useState } from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { Branch } from '../../BranchMaster/types/branch';
import { branchService } from '../../BranchMaster/services/branchService';

interface BranchDropdownProps {
  value: number;
  onChange: (value: number, branch: Branch | null) => void;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
}

const BranchDropdown: React.FC<BranchDropdownProps> = ({
  value,
  onChange,
  error,
  helperText,
  disabled,
  label = "Branch",
  placeholder = "Select a branch"
}) => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const data = await branchService.getBranchDropdown();
        setBranches(data);
      } catch (error) {
        console.error('Error fetching branches:', error);
        setBranches([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  useEffect(() => {
    console.log('Current branches:', branches);
  }, [branches]);

  const handleChange = (event: { target: { value: string | number } }) => {
    const branchId = Number(event.target.value) || 0;
    const selectedBranch = branchId ? branches.find(branch => branch.brId === branchId) || null : null;
    console.log('Selected branch:', selectedBranch, 'from id:', branchId);
    onChange(branchId, selectedBranch);
  };

  return (
    <FormControl fullWidth error={error} disabled={disabled || loading}>
      {/* <InputLabel>{label}</InputLabel> */}
      <Select
        style={{ height: "42px" }}
        value={value || ""}
        onChange={(e) => {
          const branchId = Number(e.target.value) || 0;
          const selectedBranch = branchId ? branches.find(branch => branch.brId === branchId) || null : null;
          console.log("=== BRANCH SELECTION ===");
          console.log("Selected branch:", selectedBranch, "from id:", branchId);
          onChange(branchId, selectedBranch);
        }}
        displayEmpty
        MenuProps={{
          style: { maxHeight: 300 },
        }}
      >
        <MenuItem value="">{placeholder}</MenuItem>
        {branches && branches.length > 0 ? (
          branches.map((branch) => (
            <MenuItem key={branch.brId} value={branch.brId}>
              {branch.branchName}
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled>
            {loading ? "Loading branches..." : "No branches available"}
          </MenuItem>
        )}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default BranchDropdown;
