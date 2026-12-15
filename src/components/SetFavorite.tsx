import { Heart } from 'lucide-react';
import { useFavoriteStore } from '../store/FavoriteStore';

type FavoriteButtonProps = {
  productId: string;
  label?: string;
};

export function FavoriteButton({ productId, label = 'item' }: FavoriteButtonProps) {
  const isFavorited = useFavoriteStore((state) =>
    state.favoriteIds.includes(productId),
  );
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(productId)}
      aria-pressed={isFavorited}
      aria-label={
        isFavorited
          ? `Remove ${label} from wishlist`
          : `Add ${label} to wishlist`
      }
      className="bg-midnight/80 rounded-full p-1.5 shadow-md cursor-pointer transition duration-300 hover:scale-110 active:scale-95"
    >
      <Heart
        className={`w-5 h-5 transition-colors duration-200 ${
          isFavorited ? 'fill-red-500 text-red-500' : 'text-porcelain'
        }`}
      />
    </button>
  );
}

export default FavoriteButton;
