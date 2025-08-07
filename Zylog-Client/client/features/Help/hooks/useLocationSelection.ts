// This is a custom hook to handle location selection and update related fields
import { useState, useEffect } from 'react';
import { useLocationDropdown } from './useLocationDropdown';
import { LocationDto } from '../../LocationMaster/types/location';

export function useLocationSelection(initialLocationId: number = 0) {
  const [locationId, setLocationId] = useState<number>(initialLocationId);
  const [locationInfo, setLocationInfo] = useState<LocationDto | null>(null);
  const { data: locations, isLoading } = useLocationDropdown();
  
  useEffect(() => {
    if (locations && locationId) {
      const selectedLocation = locations.find(loc => loc.locationId === locationId);
      if (selectedLocation) {
        setLocationInfo(selectedLocation);
      }
    }
  }, [locations, locationId]);

  const handleLocationChange = (newLocationId: number) => {
    setLocationId(newLocationId);
  };
  
  return {
    locationId,
    locationInfo,
    isLoading,
    handleLocationChange
  };
}
