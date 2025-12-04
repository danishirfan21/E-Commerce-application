import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsApi } from '@/services/api';
import type { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import Loading from '@/components/Loading';

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const data = await productsApi.getBySlug(slug!);
      setProduct(data);
    } catch (error) {
      console.error('Failed to fetch product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await addToCart(product!.id, quantity);
    } catch (error) {
      // Error already handled in store
    }
  };

  if (loading) return <Loading />;
  if (!product) return <div className="text-center py-12">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div>
          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-lg shadow-lg"
            />
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          {!product.in_stock && (
            <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded mb-4">
              Out of Stock
            </span>
          )}

          <div className="mb-6">
            {product.sale_price ? (
              <div>
                <span className="text-gray-500 line-through text-xl">${product.price}</span>
                <span className="text-primary-600 text-3xl font-bold ml-4">
                  ${product.sale_price}
                </span>
              </div>
            ) : (
              <span className="text-primary-600 text-3xl font-bold">${product.price}</span>
            )}
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">SKU: {product.sku}</p>
            <p className="text-sm text-gray-600">
              Availability: {product.stock_quantity} in stock
            </p>
          </div>

          {product.in_stock && (
            <div className="flex items-center gap-4 mb-6">
              <label className="font-medium">Quantity:</label>
              <input
                type="number"
                min="1"
                max={product.stock_quantity}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-20 input"
              />
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={!product.in_stock}
            className="btn btn-primary w-full md:w-auto px-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
