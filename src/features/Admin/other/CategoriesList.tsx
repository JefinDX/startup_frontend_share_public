"use client";

import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Pencil,
  Trash2,
  Move,
  Search,
  Check,
  ChevronsUpDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { useToast } from "@/hooks/ui/use-toast";

// Mock data - replace with your actual data
const mockCategories = [
  {
    id: "1",
    name: "Electronics",
    parentId: null,
    level: 1,
    children: [
      {
        id: "3",
        name: "Laptops",
        parentId: "1",
        level: 2,
        children: [
          {
            id: "5",
            name: "Gaming Laptops",
            parentId: "3",
            level: 3,
            children: [],
          },
        ],
      },
      {
        id: "4",
        name: "Smartphones",
        parentId: "1",
        level: 2,
        children: [],
      },
    ],
  },
  {
    id: "2",
    name: "Clothing",
    parentId: null,
    level: 1,
    children: [],
  },
];

type Category = {
  id: string;
  name: string;
  parentId: string | null;
  level: number;
  children: Category[];
};

export default function CategoriesListPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [deleteCategory, setDeleteCategory] = useState<Category | null>(null);
  const [moveCategory, setMoveCategory] = useState<Category | null>(null);
  const [selectedParent, setSelectedParent] = useState<string>("");
  const [editName, setEditName] = useState("");

  const toggleExpand = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleEdit = (category: Category) => {
    setEditCategory(category);
    setEditName(category.name);
  };

  const handleDelete = (category: Category) => {
    setDeleteCategory(category);
  };

  const handleMove = (category: Category) => {
    setMoveCategory(category);
    setSelectedParent("");
  };

  const confirmEdit = async () => {
    if (!editName.trim()) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Category name cannot be empty",
      });
      return;
    }

    // Here you would typically make an API call to update the category
    toast({
      title: "Success",
      description: "Category updated successfully",
    });
    setEditCategory(null);
  };

  const confirmDelete = async () => {
    // Here you would typically make an API call to delete the category
    toast({
      title: "Success",
      description: "Category deleted successfully",
    });
    setDeleteCategory(null);
  };

  const confirmMove = async () => {
    if (!selectedParent && moveCategory?.level !== 1) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a parent category",
      });
      return;
    }

    // Here you would typically make an API call to move the category
    toast({
      title: "Success",
      description: "Category moved successfully",
    });
    setMoveCategory(null);
  };

  const getAvailableParents = (category: Category) => {
    // Filter out the category itself and its descendants
    const isDescendant = (parent: Category, child: Category): boolean => {
      if (parent.id === child.id) return true;
      return parent.children.some((c) => isDescendant(c, child));
    };

    const flatten = (categories: Category[]): Category[] => {
      return categories.reduce((acc, category) => {
        return [...acc, category, ...flatten(category.children)];
      }, [] as Category[]);
    };

    return flatten(mockCategories).filter(
      (c) => c.level < category.level && !isDescendant(category, c)
    );
  };

  const renderCategory = (category: Category, depth = 0) => {
    const hasChildren = category.children.length > 0;
    const isExpanded = expandedCategories.includes(category.id);
    const matchesSearch = category.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const childrenMatchSearch = category.children.some((child) =>
      child.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!matchesSearch && !childrenMatchSearch && searchTerm) {
      return null;
    }

    return (
      <div key={category.id} className="animate-in">
        <div
          className={cn(
            "group flex items-center gap-2 p-2 rounded-lg hover:bg-accent",
            matchesSearch && searchTerm && "bg-accent"
          )}
        >
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-6 w-6", !hasChildren && "invisible")}
            onClick={() => toggleExpand(category.id)}
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
          <span className="flex-1 text-sm">{category.name}</span>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleEdit(category)}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleDelete(category)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleMove(category)}
            >
              <Move className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {hasChildren && isExpanded && (
          <div className="ml-4 pl-4 border-l">
            {category.children.map((child) => renderCategory(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">
            Manage your category hierarchy
          </p>
        </div>
        <Button
          onClick={() =>
            setExpandedCategories((prev) =>
              prev.length === 0 ? mockCategories.map((c) => c.id) : []
            )
          }
        >
          {expandedCategories.length === 0 ? "Expand All" : "Collapse All"}
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search categories..."
          className="pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="border rounded-lg">
        {mockCategories.map((category) => renderCategory(category))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editCategory} onOpenChange={() => setEditCategory(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>
              Make changes to the category name.
            </DialogDescription>
          </DialogHeader>
          <Input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Category name"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditCategory(null)}>
              Cancel
            </Button>
            <Button onClick={confirmEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog
        open={!!deleteCategory}
        onOpenChange={() => setDeleteCategory(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the category
              {deleteCategory?.children.length
                ? " and all its subcategories"
                : ""}
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Move Dialog */}
      <Dialog open={!!moveCategory} onOpenChange={() => setMoveCategory(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Move Category</DialogTitle>
            <DialogDescription>Select a new parent category.</DialogDescription>
          </DialogHeader>
          {moveCategory && moveCategory.level > 1 && (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className="w-full justify-between"
                >
                  {selectedParent
                    ? getAvailableParents(moveCategory).find(
                      (category) => category.id === selectedParent
                    )?.name
                    : "Select parent category..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0">
                <Command>
                  <CommandInput placeholder="Search categories..." />
                  <CommandList>
                    <CommandEmpty>No categories found.</CommandEmpty>
                    <CommandGroup>
                      {getAvailableParents(moveCategory).map((category) => (
                        <CommandItem
                          key={category.id}
                          value={category.id}
                          onSelect={() => setSelectedParent(category.id)}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              selectedParent === category.id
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
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setMoveCategory(null)}>
              Cancel
            </Button>
            <Button onClick={confirmMove}>Move category</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
