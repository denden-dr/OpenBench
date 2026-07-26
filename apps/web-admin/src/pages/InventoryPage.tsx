import { useState, useEffect, useCallback } from 'react'
import type { Product } from '@/types/pos'
import { inventoryService } from '@/services/inventoryService'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Plus, ShieldAlert } from 'lucide-react'
import { AddProductModal } from '@/features/inventory/components/AddProductModal'
import { EditProductModal } from '@/features/inventory/components/EditProductModal'
import { AdjustStockModal } from '@/features/inventory/components/AdjustStockModal'
import { InventoryTable } from '@/features/inventory/components/InventoryTable'
import { useAsync } from '@/hooks/useAsync'
import { useDebounce } from '@/hooks/useDebounce'
import { toast } from '@/stores/toastStore'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { parseApiError } from '@/lib/api'

function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearchQuery = useDebounce(searchQuery, 300)
  
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isAdjustOpen, setIsAdjustOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedEditProduct, setSelectedEditProduct] = useState<Product | null>(null)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  // Use custom hook for async fetching
  const { loading, error, execute: loadProducts } = useAsync(
    useCallback(() => inventoryService.getProducts({ limit: 50 }), [])
  )

  const fetchProducts = useCallback(async () => {
    try {
      const result = await loadProducts()
      setProducts(result.data)
    } catch {
      // Handled by useAsync
    }
  }, [loadProducts])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product)
    setIsDeleteOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!productToDelete) return
    setIsDeleting(true)
    try {
      await inventoryService.deleteProduct(productToDelete.id)
      setProducts((prev) => prev.filter((p) => p.id !== productToDelete.id))
      toast.success('Produk berhasil dihapus')
    } catch (err: unknown) {
      toast.error(parseApiError(err))
    } finally {
      setIsDeleting(false)
      setProductToDelete(null)
    }
  }

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  )

  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500">Memuat produk...</p>
      </div>
    )
  }

  if (error && products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="flex items-center gap-2 text-red-500">
          <ShieldAlert className="w-5 h-5" />
          <p className="font-semibold">{error}</p>
        </div>
        <Button onClick={fetchProducts} variant="outline">Coba Lagi</Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Product Inventory
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Kelola produk, lacak tingkat stok, dan sesuaikan jumlah untuk aksesoris toko.
          </p>
        </div>

        <Button 
          className="font-semibold bg-primary hover:bg-secondary cursor-pointer"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus className="w-4 h-4 mr-1" />
          Tambah Produk
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
          <Input
            placeholder="Cari produk berdasarkan nama..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus-visible:ring-primary/20"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <InventoryTable 
        products={filteredProducts}
        onEdit={(p) => {
          setSelectedEditProduct(p)
          setIsEditOpen(true)
        }}
        onAdjust={(p) => {
          setSelectedProduct(p)
          setIsAdjustOpen(true)
        }}
        onDelete={(id) => {
          const product = products.find((p) => p.id === id)
          if (product) handleDeleteClick(product)
        }}
      />

      {/* Modals */}
      <AddProductModal 
        isOpen={isAddOpen}
        onOpenChange={setIsAddOpen}
        onSuccess={(created) => {
          setProducts([created, ...products])
          toast.success('Produk berhasil ditambahkan')
        }}
      />

      <EditProductModal 
        isOpen={isEditOpen}
        onOpenChange={setIsEditOpen}
        product={selectedEditProduct}
        onSuccess={(updated) => {
          setProducts(products.map(p => p.id === updated.id ? updated : p))
          toast.success('Produk berhasil diperbarui')
        }}
      />

      <AdjustStockModal 
        isOpen={isAdjustOpen}
        onOpenChange={setIsAdjustOpen}
        product={selectedProduct}
        onSuccess={(updated) => {
          setProducts(products.map(p => p.id === updated.id ? updated : p))
          toast.success('Stok produk berhasil disesuaikan')
        }}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Hapus Produk"
        description={`Apakah Anda yakin ingin menghapus produk "${productToDelete?.name}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmText="Hapus"
        variant="destructive"
        loading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  )
}

export default InventoryPage

