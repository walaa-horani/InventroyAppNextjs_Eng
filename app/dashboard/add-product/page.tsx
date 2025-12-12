"use client"

import { addProduct } from '@/app/products/new/actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { toast } from 'sonner'

function NewProductPage() {

    const router = useRouter()

    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData: FormData){
        setLoading(true);

        try {
          await addProduct(formData)
          toast.success("Product added successfully!");

          router.push("/dashboard")

        } catch (error) {
              toast.error("Failed to add product.");
              console.error(error);
        }finally{
            setLoading(false);
        }
        
    }
  return (
    <Card className="shadow-md max-w-7xl mx-auto my-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Add New Product</CardTitle>
      </CardHeader>

      <CardContent>
        <form action={handleSubmit} className="space-y-6">

          {/* Product Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              name="name"
              required
              placeholder="Wireless Mouse"
              className="focus-visible:ring-purple-500"
            />
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label htmlFor="price">Price ($)</Label>
            <Input
              id="price"
              name="price"
              type="number"
              min="1"
              required
              placeholder="20"
              className="focus-visible:ring-purple-500"
            />
          </div>

          {/* Stock */}
          <div className="space-y-2">
            <Label htmlFor="stock">Stock</Label>
            <Input
              id="stock"
              name="stock"
              type="number"
              min="0"
              required
              placeholder="50"
              className="focus-visible:ring-purple-500"
            />
          </div>

          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              name="quantity"
              type="number"
              min="1"
              required
              placeholder="10"
              className="focus-visible:ring-purple-500"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {loading ? "Saving..." : "Add Product"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default NewProductPage