'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'
import { ProductTable } from '@/components/products/product-table'
import { ProductDrawer } from '@/components/products/product-drawer'
import { DeleteConfirmation } from '@/components/products/delete-confirmation'
import { Plus } from 'lucide-react'

export interface Product {
  id: string
  name: string
  technology: string
  description: string
  price: number
  discount: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Load products from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('products')
    if (saved) {
      setProducts(JSON.parse(saved))
    } else {
      // Default products
      const defaultProducts: Product[] = [
        {
          id: '1',
          name: 'Education Dashboard',
          technology: 'Angular',
          description: 'Start developing with an open-source library...',
          price: 149,
          discount: 'No',
        },
        {
          id: '2',
          name: 'React UI Kit',
          technology: 'React JS',
          description: 'Start developing with an open-source library...',
          price: 129,
          discount: '10%',
        },
      ]
      setProducts(defaultProducts)
      localStorage.setItem('products', JSON.stringify(defaultProducts))
    }
  }, [])

  const handleAddProduct = () => {
    setEditingProduct(null)
    setIsDrawerOpen(true)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsDrawerOpen(true)
  }

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      // Update existing
      const updated = products.map((p) => (p.id === product.id ? product : p))
      setProducts(updated)
      localStorage.setItem('products', JSON.stringify(updated))
    } else {
      // Add new
      const newProduct = {
        ...product,
        id: Date.now().toString(),
      }
      const updated = [...products, newProduct]
      setProducts(updated)
      localStorage.setItem('products', JSON.stringify(updated))
    }
    setIsDrawerOpen(false)
  }

  const handleDeleteClick = (id: string) => {
    setDeletingProductId(id)
    setIsDeleteOpen(true)
  }

  const handleConfirmDelete = () => {
    if (deletingProductId) {
      const updated = products.filter((p) => p.id !== deletingProductId)
      setProducts(updated)
      localStorage.setItem('products', JSON.stringify(updated))
    }
    setIsDeleteOpen(false)
    setDeletingProductId(null)
  }

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.technology.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <Sidebar />
      <main className="md:ml-64 pt-16">
        <div className="p-4 md:p-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/dashboard" className="hover:text-white cursor-pointer">
              Home
            </Link>
            <span>/</span>
            <span className="hover:text-white cursor-pointer">CRUD</span>
            <span>/</span>
            <span className="text-gray-500">Products</span>
          </div>

          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">All products</h1>
          </div>

          {/* Search and Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Search for products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddProduct}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              Add new product
            </button>
          </div>

          {/* Products Table */}
          <ProductTable
            products={filteredProducts}
            onEdit={handleEditProduct}
            onDelete={handleDeleteClick}
          />
        </div>
      </main>

      <ProductDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSave={handleSaveProduct}
        product={editingProduct}
      />

      <DeleteConfirmation
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
