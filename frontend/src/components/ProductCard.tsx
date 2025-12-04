import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await addToCart(product.id, 1);
    } catch (error) {
      // Error already handled in store
    }
  };

  return (
    <Link
      to={`/products/${product.slug}`}
      className="card hover:shadow-lg transition-shadow duration-200"
    >
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
      )}

      {!product.in_stock && (
        <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded mb-2">
          Out of Stock
        </span>
      )}

      {product.is_featured && (
        <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded mb-2 ml-2">
          Featured
        </span>
      )}

      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

      <div className="flex items-center justify-between">
        <div>
          {product.sale_price ? (
            <div>
              <span className="text-gray-500 line-through text-sm">${product.price}</span>
              <span className="text-primary-600 text-xl font-bold ml-2">
                ${product.sale_price}
              </span>
            </div>
          ) : (
            <span className="text-primary-600 text-xl font-bold">${product.price}</span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={!product.in_stock}
          className="btn btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add to Cart
        </button>
      </div>

      <p className="text-gray-500 text-xs mt-2">
        {product.stock_quantity} in stock
      </p>
    </Link>
  );
}
