import { Link } from 'react-router-dom'
import { Photo } from './ui.jsx'

/** Product tile: main photo, second photo fades in on hover (like Sneako's cards). */
export default function ProductCard({ product, showCategory = false, ratio = 'aspect-[4/5]', blurb }) {
  const [main, second] = product.images
  return (
    <Link to={`/shop/${product.slug}`} className="group flex flex-col gap-2.5">
      <div className={`relative ${ratio} overflow-hidden rounded-3xl`}>
        <Photo
          src={main}
          alt={product.name}
          tone={product.tone}
          slot={`product: ${product.slug}`}
          className="h-full w-full"
          imgClassName="transition duration-700 ease-soft group-hover:scale-[1.04]"
        />
        {second && (
          <img
            src={second}
            alt=""
            loading="lazy"
            onError={(e) => e.currentTarget.remove()}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
      </div>
      <div className="mt-1 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        <span className="text-[17px] font-semibold underline-offset-4 group-hover:underline">{product.name}</span>
        <span className="whitespace-nowrap text-muted">{product.price}</span>
      </div>
      {blurb && <span className="-mt-1 text-[15px] text-muted">{blurb}</span>}
      {showCategory && <span className="-mt-1 text-sm text-muted">{product.category}</span>}
    </Link>
  )
}
