"use client";

import type React from "react";

import { useState } from "react";
import { Check, ChevronsUpDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/ui/use-toast";

// Mock data - replace with your actual data fetching
const mockCategories = [
  { id: "1", name: "Electronics", parentId: null, level: 1 },
  { id: "2", name: "Clothing", parentId: null, level: 1 },
  { id: "3", name: "Laptops", parentId: "1", level: 2 },
  { id: "4", name: "Smartphones", parentId: "1", level: 2 },
  { id: "5", name: "Gaming Laptops", parentId: "3", level: 3 },
];

export default function AddNewCategory() {
  const { toast } = useToast();
  const [open, setOpen] = useState([false, false, false]);
  const [values, setValues] = useState(["", "", ""]);
  const [newCategory, setNewCategory] = useState(["", "", ""]);

  const getFilteredCategories = (
    level: number,
    parentId: string | null = null
  ) => {
    return mockCategories.filter(
      (category) => category.level === level && category.parentId === parentId
    );
  };

  const handleSelect = (value: string, level: number) => {
    const newValues = [...values];
    newValues[level - 1] = value;
    // Reset child categories when parent changes
    if (level < 3) {
      newValues.fill("", level);
      setNewCategory(newValues.map(() => ""));
    }
    setValues(newValues);
    setOpen((prev) => prev.map((_, i) => (i === level - 1 ? false : prev[i])));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate that we have at least a main category
    if (!values[0] && !newCategory[0]) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select or create a main category",
      });
      return;
    }

    // Here you would typically make an API call to save the categories
    console.log("Saving categories:", {
      mainCategory: values[0] || newCategory[0],
      subCategory: values[1] || newCategory[1],
      subSubCategory: values[2] || newCategory[2],
    });

    toast({
      title: "Success",
      description: "Categories saved successfully",
    });

    // Reset form
    setValues(["", "", ""]);
    setNewCategory(["", "", ""]);
  };

  const CategorySelect = ({
    level,
    parentId,
  }: {
    level: number;
    parentId: string | null;
  }) => (
    <div className="grid gap-2">
      <Label>
        {level === 1
          ? "Main Category"
          : level === 2
            ? "Sub Category"
            : "Sub-Sub Category"}
      </Label>
      <Popover
        open={open[level - 1]}
        onOpenChange={(isOpen) =>
          setOpen((prev) =>
            prev.map((_, i) => (i === level - 1 ? isOpen : prev[i]))
          )
        }
      >
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open[level - 1]}
            className="w-full justify-between"
          >
            {values[level - 1]
              ? mockCategories.find(
                (category) => category.id === values[level - 1]
              )?.name
              : `Select ${level === 1 ? "main" : level === 2 ? "sub" : "sub-sub"
              } category...`}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <Command>
            <CommandInput
              placeholder={`Search ${level === 1 ? "main" : level === 2 ? "sub" : "sub-sub"
                } category...`}
            />
            <CommandList>
              <CommandEmpty>No category found.</CommandEmpty>
              <CommandGroup>
                {getFilteredCategories(
                  level,
                  level === 1 ? null : values[level - 2]
                ).map((category) => (
                  <CommandItem
                    key={category.id}
                    value={category.id}
                    onSelect={() => handleSelect(category.id, level)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        values[level - 1] === category.id
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    {category.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <div className="flex gap-2 items-center">
        <Input
          placeholder={`Or create new ${level === 1 ? "main" : level === 2 ? "sub" : "sub-sub"
            } category`}
          value={newCategory[level - 1]}
          onChange={(e) => {
            const newCategories = [...newCategory];
            newCategories[level - 1] = e.target.value;
            setNewCategory(newCategories);
          }}
        />
        <Button
          size="icon"
          variant="outline"
          onClick={() => {
            if (newCategory[level - 1]) {
              // Here you would typically make an API call to create the new category
              toast({
                title: "Success",
                description: `New ${level === 1 ? "main" : level === 2 ? "sub" : "sub-sub"
                  } category created`,
              });
            }
          }}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Category Management
        </h1>
        <p className="text-muted-foreground">
          Create or select categories across three levels of hierarchy.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <CategorySelect level={1} parentId={null} />

        {(values[0] || newCategory[0]) && (
          <CategorySelect level={2} parentId={values[0]} />
        )}

        {(values[1] || newCategory[1]) && (
          <CategorySelect level={3} parentId={values[1]} />
        )}

        <Button type="submit" className="w-full">
          Save Categories
        </Button>
      </form>
    </div>
  );
}
