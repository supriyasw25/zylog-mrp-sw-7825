import React, { useState, useEffect } from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  CircularProgress,
  FormHelperText,
} from "@mui/material";
import { useLocationDropdown } from "../hooks/useLocationDropdown";
import { LocationDto } from "../../LocationMaster/types/location";

interface LocationDropdownProps {
  value: number;
  onChange: (value: number, location?: LocationDto) => void;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  required?: boolean;
  label?: string;
  placeholder?: string;
}

const LocationDropdown: React.FC<LocationDropdownProps> = ({
  value,
  onChange,
  disabled = false,
  error = false,
  helperText = "",
  required = false,
  label = "Location",
  placeholder = "Select a location",
}) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState<string>("");
  const [localLocations, setLocalLocations] = useState<LocationDto[]>([]);
  const { data: locations, isLoading, isError } = useLocationDropdown(debouncedSearchTerm);
  const [selectedLocation, setSelectedLocation] = useState<LocationDto | null>(null);

  // Debounce search term to avoid too many API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim()) {
        setDebouncedSearchTerm(searchTerm);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Update local locations when API data changes
  useEffect(() => {
    if (locations) {
      setLocalLocations(prev => {
        // Combine previous and new locations, removing duplicates
        const combined = [...prev, ...locations];
        return Array.from(new Map(combined.map(item => [item.locationId, item])).values());
      });
    }
  }, [locations]);

  // Find selected location from local data when value changes
  useEffect(() => {
    if (value) {
      const found = localLocations.find(loc => loc.locationId === value);
      if (found) {
        setSelectedLocation(found);
      }
    } else {
      setSelectedLocation(null);
    }
  }, [value, localLocations]);

  const handleChange = (event: any, newValue: LocationDto | null) => {
    setSelectedLocation(newValue);
    onChange(newValue?.locationId || 0, newValue || undefined);
    // Clear search term when a value is selected
    setSearchTerm("");
    setDebouncedSearchTerm("");
  };

  const handleInputChange = (event: React.SyntheticEvent, newInputValue: string) => {
    setSearchTerm(newInputValue);
  };

  return (
    <FormControl fullWidth>
      {/* <InputLabel>{`${label}${required ? " *" : ""}`}</InputLabel> */}
      <Select
        style={{ height: "42px" }}
        value={value || ""}
        onChange={(e) => {
          const selectedValue = e.target.value as string;
          const selectedLocation = localLocations.find(
            (loc) => loc.locationId === parseInt(selectedValue, 10)
          );
          onChange(parseInt(selectedValue, 10), selectedLocation);
          setSelectedLocation(selectedLocation || null);
        }}
        displayEmpty
        disabled={disabled}
        MenuProps={{
          style: { maxHeight: 300 },
        }}
      >
        <MenuItem value="">{placeholder}</MenuItem>
        {localLocations.length > 0 ? (
          localLocations.map((location) => (
            <MenuItem key={location.locationId} value={location.locationId.toString()}>
              {location.name} ({location.locationCode})
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled>
            {isLoading ? "Loading locations..." : "No locations found"}
          </MenuItem>
        )}
      </Select>
      {error && <FormHelperText error>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default LocationDropdown;
