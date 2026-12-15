import { useEffect, useState } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import type { Product } from '../api/products';
import {
  ApiError,
  fetchProduct,
  fetchProducts,
  getErrorMessage,
  isAbortError,
} from '../api/products';
import { ErrorMessage, LoadingSpinner } from '../components/StatusMessage';
import { useCartStore } from '../store/CartStore';
import { useToastStore } from '../store/ToastStore';

function ProductDetailPage() {
  const { productId } = useParams({ strict: false });
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useToastStore((state) => state.showToast);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!productId) return;

    // Abort the previous request if the user navigates to another product
    const controller = new AbortController();

    const loadProduct = async () => {
      setIsLoading(true);
      setError(null);
      setIsNotFound(false);
      setProduct(null);
      setSimilarProducts([]);
      try {
        setProduct(await fetchProduct(productId, controller.signal));
      } catch (err) {
        if (isAbortError(err)) return;
        if (err instanceof ApiError && err.status === 404) {
          setIsNotFound(true);
        } else {
          setError(getErrorMessage(err));
        }
        console.error('Failed to fetch product:', err);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    void loadProduct();

    return () => controller.abort();
  }, [productId, retryCount]);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [justAdded]);

  useEffect(() => {
    if (!product) return;

    const controller = new AbortController();

    const getSimilarProducts = async () => {
      try {
        const products = await fetchProducts(controller.signal);

        const similar = products.filter(
          (item: Product) =>
            item.id !== product.id &&
            item.tags.some((tag) => product.tags.includes(tag)),
        );

        setSimilarProducts(similar);
      } catch (err) {
        // Optional section: if it fails, just hide it instead of breaking the page
        if (!isAbortError(err)) {
          console.error('Failed to fetch similar products:', err);
        }
      }
    };

    void getSimilarProducts();

    return () => controller.abort();
  }, [product]);

  if (productId && isLoading) {
    return <LoadingSpinner label="Loading product..." />;
  }

  if (!productId || isNotFound) {
    return (
      <ErrorMessage
        title="Product not found"
        message="This product may have been removed or the link is incorrect."
        showHomeLink
      />
    );
  }

  if (error || !product) {
    return (
      <ErrorMessage
        title="Could not load product"
        message={error ?? 'Something unexpected went wrong. Please try again.'}
        onRetry={() => setRetryCount((count) => count + 1)}
        showHomeLink
      />
    );
  }

  const hasDiscount = product.discountedPrice < product.price;
  const discountPercent = Math.round(
    ((product.price - product.discountedPrice) / product.price) * 100,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-10 text-mist">
      <Link
        to="/"
        className="self-start text-sm text-mist hover:text-champagne transition"
      >
        &larr; Back to products
      </Link>

      <article className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative rounded-lg overflow-hidden border shadow-sm bg-deep-slate">
          {hasDiscount && (
            <p className="absolute top-0 right-2 z-10 bg-gold text-midnight text-sm font-bold px-3 py-1 [clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%,10%_50%)] shadow-md">
              -{discountPercent}%
            </p>
          )}
          <img
            className="w-full aspect-[3/4] object-cover"
            src={product.image.url}
            alt={product.image.alt || product.title}
          />
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-left text-3xl md:text-4xl">{product.title}</h2>
          <p className="text-sm text-gold">
            {'★'.repeat(Math.round(product.rating))}
            {'☆'.repeat(5 - Math.round(product.rating))}
            <span className="ml-2 text-mist">
              {product.rating} / 5 ({product.reviews.length} reviews)
            </span>
          </p>

          {hasDiscount ? (
            <div className="flex items-baseline gap-3">
              <span className="text-champagne font-semibold text-2xl">
                kr {product.discountedPrice.toFixed(2)},-
              </span>
              <span className="text-mist/70 line-through">
                kr {product.price.toFixed(2)},-
              </span>
            </div>
          ) : (
            <span className="font-semibold text-2xl text-porcelain">
              kr {product.price.toFixed(2)},-
            </span>
          )}

          <p className="text-mist leading-relaxed">{product.description}</p>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-deep-slate text-mist px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <button
            type="button"
            aria-label="Add to cart"
            className={`mt-2 w-full sm:w-auto sm:self-start px-8 py-3 rounded-lg font-semibold transition hover:cursor-pointer ${justAdded ? 'bg-green-600 text-white' : 'bg-gold text-midnight hover:bg-champagne'}`}
            onClick={() => {
              addItem({
                id: product.id,
                title: product.title,
                price: product.discountedPrice,
                image: product.image,
              });
              setJustAdded(true);
              showToast(`${product.title} added to cart`);
            }}
          >
            {justAdded ? 'Added to cart ✓' : 'Add to Cart'}
          </button>
        </div>
      </article>

      <section className="flex flex-col gap-4">
        <h2 className="text-left">Reviews</h2>
        {product.reviews.length > 0 ? (
          <ul className="flex flex-col gap-3 m-0">
            {product.reviews.map((review) => (
              <li
                key={review.id}
                className="block m-0 border rounded-lg bg-deep-slate p-4 shadow-sm"
              >
                <p className="text-sm text-gold mb-1">
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </p>
                <p className="text-mist">{review.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-mist">No reviews yet.</p>
        )}
      </section>

      {similarProducts.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-left">Maybe You Also Like</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 m-0">
            {similarProducts.map((item) => (
              <li
                key={item.id}
                className="block m-0 border rounded-lg bg-deep-slate shadow-sm overflow-hidden transition hover:shadow-md hover:border-gold"
              >
                <Link
                  to="/product/$productId"
                  params={{ productId: item.id }}
                  className="flex flex-col h-full m-0"
                >
                  <img
                    className="aspect-[3/4] w-full object-cover"
                    src={item.image.url}
                    alt={item.image.alt || item.title}
                  />
                  <div className="p-2 flex flex-col gap-1">
                    <h3 className="font-bold text-sm line-clamp-1">
                      {item.title}
                    </h3>
                    {item.discountedPrice < item.price ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-champagne font-semibold">
                          kr {item.discountedPrice.toFixed(2)},-
                        </span>
                        <span className="text-mist/70 line-through text-xs">
                          kr {item.price.toFixed(2)},-
                        </span>
                      </div>
                    ) : (
                      <span className="font-semibold text-porcelain">
                        kr {item.price.toFixed(2)},-
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default ProductDetailPage;
