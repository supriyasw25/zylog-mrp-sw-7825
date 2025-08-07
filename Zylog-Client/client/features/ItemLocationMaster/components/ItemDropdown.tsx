import React, { useState, useEffect } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronsUpDown } from "lucide-react";
import { CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, Command } from "@/components/ui/command";
import { useItemHelp } from "../hooks/useItemHelp";
import { cn } from "@/lib/utils";

interface ItemDropdownProps {
  value: number;
  onChange: (itemId: number, itemName: string, itemCode?: string) => void;
  disabled?: boolean;
  error?: boolean;
  placeholder?: string;
}

export const ItemDropdown: React.FC<ItemDropdownProps> = ({
  value,
  onChange,
  disabled = false,
  error = false,
  placeholder = "Select an item"
}) => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { items, loading, fetchItems } = useItemHelp();
  const [selectedItem, setSelectedItem] = useState<{id: number, name: string, code?: string} | null>(null);

  // Fetch items when search query changes or on first load
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchItems(searchQuery);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, fetchItems]);

  // Find selected item details on component mount or when value changes
  useEffect(() => {
    if (value && items.length > 0) {
      const item = items.find(item => item.id === value.toString() || item.id === value);
      if (item) {
        setSelectedItem({
          id: typeof item.id === 'string' ? parseInt(item.id) : item.id,
          name: item.itemName,
          code: item.itemCode
        });
      }
    } else if (value === 0) {
      setSelectedItem(null);
    }
  }, [value, items]);

  const handleSelectItem = (item: any) => {
    const itemId = typeof item.id === 'string' ? parseInt(item.id) : item.id;
    onChange(itemId, item.itemName, item.itemCode);
    setSelectedItem({
      id: itemId,
      name: item.itemName,
      code: item.itemCode
    });
    setOpen(false);
  };

  return (
    <Popover open={open && !disabled} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "w-full justify-between font-normal",
            error ? "border-red-500" : "",
            !selectedItem && "text-muted-foreground"
          )}
        >
          {selectedItem ? `${selectedItem.name}${selectedItem.code ? ` (${selectedItem.code})` : ''}` : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command>
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <CommandInput
              placeholder="Search items..."
              value={searchQuery}
              onValueChange={setSearchQuery}
              className="flex-1 border-0 outline-none focus-visible:ring-0"
            />
          </div>
          <CommandList>
            <CommandEmpty>{loading ? "Loading..." : "No items found."}</CommandEmpty>
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  key={item.id}
                  value={item.itemName}
                  onSelect={() => handleSelectItem(item)}
                >
                  <div className="flex flex-col">
                    <span>{item.itemName}</span>
                    {item.itemCode && <span className="text-xs text-muted-foreground">Code: {item.itemCode}</span>}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
