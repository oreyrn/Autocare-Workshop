import { Star } from 'lucide-react';

interface StarRatingProps {
  rating?: number;
  sizeClass?: string;
}

export function StarRating({ rating = 4.6, sizeClass = 'h-4 w-4' }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasPartial = rating - fullStars >= 0.25;

  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => {
        if (index < fullStars) {
          return (
            <Star
              key={index}
              className={`${sizeClass} fill-[#F2B01E] text-[#F2B01E]`}
              strokeWidth={1.75}
            />
          );
        }
        if (index === fullStars && hasPartial) {
          return (
            <span key={index} className={`relative inline-block ${sizeClass}`}>
              <Star
                className={`absolute inset-0 ${sizeClass} text-[#F2B01E]/45`}
                strokeWidth={1.75}
              />
              <span className="absolute inset-y-0 left-0 w-[62%] overflow-hidden">
                <Star
                  className={`${sizeClass} fill-[#F2B01E] text-[#F2B01E]`}
                  strokeWidth={1.75}
                />
              </span>
            </span>
          );
        }
        return (
          <Star
            key={index}
            className={`${sizeClass} text-[#F2B01E]/45`}
            strokeWidth={1.75}
          />
        );
      })}
    </span>
  );
}
