import { useState, useEffect, useCallback } from "react";
import { LocationDto, LocationFormData } from "../types/location";
import {
  locationService,
  LocationListResponse,
  LocationFilters,
} from "../services/locationService";

export const useLocationList = () => {
  const [data, setData] = useState<LocationListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState<LocationFilters>({});

  const fetchLocations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await locationService.getLocations(page, limit, filters);
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch locations",
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const handleFilterChange = (newFilters: LocationFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const refresh = () => {
    fetchLocations();
  };

  return {
    data,
    loading,
    error,
    page,
    limit,
    filters,
    handlePageChange,
    handleLimitChange,
    handleFilterChange,
    refresh,
  };
};

export const useLocation = (id?: number) => {
  const [location, setLocation] = useState<LocationDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchLocation = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await locationService.getLocationById(id);
        setLocation(response);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch location",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
  }, [id]);

  return { location, loading, error };
};

export const useLocationMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addLocation = async (
    locationData: LocationFormData,
  ): Promise<LocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await locationService.addLocation(locationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateLocation = async (
    id: number,
    locationData: Partial<LocationFormData>,
  ): Promise<LocationDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await locationService.updateLocation(id, locationData);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update location");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteLocation = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const success = await locationService.deleteLocation(id);
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete location");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addLocation,
    updateLocation,
    deleteLocation,
    loading,
    error,
  };
};
