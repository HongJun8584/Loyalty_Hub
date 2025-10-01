import HeroCarousel from '../HeroCarousel';

export default function HeroCarouselExample() {
  const slides = [
    {
      id: "1",
      type: "image" as const,
      url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop",
      title: "Summer Special",
      description: "Enjoy 20% off on all drinks!"
    },
    {
      id: "2",
      type: "image" as const,
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
      title: "New Menu Items",
      description: "Try our freshly baked pastries"
    },
    {
      id: "3",
      type: "image" as const,
      url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop",
      title: "Happy Hour",
      description: "Every day from 3-5 PM"
    }
  ];

  return (
    <div className="p-6">
      <HeroCarousel slides={slides} />
    </div>
  );
}
