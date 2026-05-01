import { Product } from '@/app/crud/products/page'
import { Edit, Trash2 } from 'lucide-react'

interface ProductTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">No products found</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      <table className="w-full table-auto">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider w-10">
              <input
                type="checkbox"
                className="w-4 h-4 rounded cursor-pointer"
                readOnly
              />
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-32">
              Product Name
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-24">
              Technology
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-40">
              Description
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-24">
              ID
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-16">
              Price
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-20">
              Discount
            </th>
            <th className="px-3 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider min-w-40">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-700/50 transition-colors">
              <td className="px-3 py-4">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded cursor-pointer"
                  readOnly
                />
              </td>
              <td className="px-3 py-4">
                <div>
                  <div className="font-medium text-white text-sm">{product.name}</div>
                  <div className="text-xs text-gray-500">Html templates</div>
                </div>
              </td>
              <td className="px-3 py-4 text-gray-300 text-sm">{product.technology}</td>
              <td className="px-3 py-4 text-gray-400 text-sm max-w-sm truncate">
                {product.description}
              </td>
              <td className="px-3 py-4 text-gray-400 text-sm">#{product.id}</td>
              <td className="px-3 py-4 text-white font-medium text-sm">${product.price}</td>
              <td className="px-3 py-4 text-gray-400 text-sm">{product.discount}</td>
              <td className="px-3 py-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(product)}
                    className="px-3 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors flex items-center gap-1 text-xs"
                  >
                    <Edit className="w-3 h-3" />
                    Update
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="px-3 py-2 bg-red-600 text-white rounded font-medium hover:bg-red-700 transition-colors flex items-center gap-1 text-xs border border-red-500"
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete item
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
