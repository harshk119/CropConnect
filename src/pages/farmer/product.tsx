import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProducts, addProduct, updateProduct, deleteProduct, type Product as ProductType } from "@/store/slice/productSlice";
import type { RootState } from "@/store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Package, Plus, Edit2, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const productSchema = z.object({
  name: z.string().min(2, "Product name must be at least 2 characters."),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase alphanumeric and hyphens only (e.g. fresh-apples)."),
  price: z.coerce.number().min(1, "Price must be greater than 0."),
  description: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function Product() {
  const dispatch = useAppDispatch();
  const { items: products, loading } = useAppSelector((state: RootState) => state.products);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductType | null>(null);
  
  // Track selected file locally
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleOpenDialog = (product?: ProductType) => {
    setFileError(null);
    setSelectedFile(null);
    
    if (product) {
      setEditingProduct(product);
      reset({
        name: product.name,
        slug: product.slug,
        price: product.price,
        description: product.description || "",
      });
    } else {
      setEditingProduct(null);
      reset({
        name: "",
        slug: "",
        price: undefined,
        description: "",
      });
    }
    setIsDialogOpen(true);
  };

  const handleOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
        setEditingProduct(null);
        setSelectedFile(null);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setFileError(null);
    } else {
      setSelectedFile(null);
    }
  };

  const onSubmit = async (data: ProductFormValues) => {
    // Force require file internally if adding a brand new product
    if (!editingProduct && !selectedFile) {
        setFileError("An image upload is required.");
        return;
    }

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("slug", data.slug);
    formData.append("price", String(data.price));
    if (data.description) formData.append("description", data.description);
    
    // Mount file if passed!
    if (selectedFile) {
        formData.append("image", selectedFile);
    }

    if (editingProduct) {
      const action = await dispatch(updateProduct({ id: editingProduct.id, formData }));
      if (updateProduct.fulfilled.match(action)) {
        setIsDialogOpen(false);
        reset();
      } else {
        alert(action.payload || "Failed to update product");
      }
    } else {
      const action = await dispatch(addProduct(formData));
      if (addProduct.fulfilled.match(action)) {
        setIsDialogOpen(false);
        reset();
      } else {
        alert(action.payload || "Failed to add product");
      }
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete '${name}'? This action cannot be undone.`)) {
      const action = await dispatch(deleteProduct(id));
      if (!deleteProduct.fulfilled.match(action)) {
        alert(action.payload || "Failed to delete product");
      }
    }
  };

  return (
    <div className="h-full flex flex-col p-8 bg-gray-50/50">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Inventory</h2>
          <p className="text-gray-500 mt-1">Manage your available farmer products and listings.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" placeholder="e.g. Organic Apples" {...register("name")} />
                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">Slug (URL Safe)</Label>
                <Input id="slug" placeholder="e.g. organic-apples" {...register("slug")} />
                {errors.slug && <p className="text-xs text-red-500">{errors.slug.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Image Upload</Label>
                <Input id="image" type="file" accept="image/jpeg, image/png, image/jpg" onChange={onFileChange} />
                <p className="text-xs text-gray-500 mt-1 pb-1">
                    {editingProduct ? "Uploading a new file overrides the existing image." : "Required."}
                </p>
                {fileError && <p className="text-xs text-red-500">{fileError}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price (₹)</Label>
                <Input id="price" type="number" step="0.01" placeholder="99.00" {...register("price")} />
                {errors.price && <p className="text-xs text-red-500">{errors.price.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="A brief description..." {...register("description")} />
                {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : editingProduct ? "Update Product" : "Save Product"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading && products.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
        </div>
      ) : products.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto">
          <Package className="h-12 w-12 text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900">No products found</h3>
          <p className="text-gray-500 mt-2 mb-4">You haven't listed any products yet. Click the button above to add your first crop!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="flex flex-col overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow group">
              <div className="aspect-video w-full bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/600x400/e2e8f0/64748b?text=No+Image'; }}
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start gap-2">
                  <CardTitle className="text-lg line-clamp-1" title={product.name}>{product.name}</CardTitle>
                  <span className="font-semibold text-green-700 whitespace-nowrap">₹{product.price}</span>
                </div>
                <p className="text-xs text-gray-400 font-mono" title={product.slug}>/{product.slug}</p>
              </CardHeader>
              {product.description && (
                <CardContent className="flex-1">
                  <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
                </CardContent>
              )}
              <CardFooter className="pt-2 flex justify-end gap-2 border-t border-gray-100 mt-auto bg-gray-50/50">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 text-gray-600 hover:text-green-600 hover:border-green-200 hover:bg-green-50"
                  onClick={() => handleOpenDialog(product)}
                >
                  <Edit2 className="h-3 w-3 mr-1" /> Edit
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 text-gray-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50"
                  onClick={() => handleDelete(product.id, product.name)}
                >
                  <Trash2 className="h-3 w-3 mr-1" /> Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
