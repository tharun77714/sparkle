import Link from 'next/link';

const galleryData = [
  {
    title: "Women Jewellery",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    link: "/dashboard/gallery/women",
  },
  {
    title: "Men Jewellery",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    link: "/dashboard/gallery/men",
  },
  {
    title: "Kids Jewellery",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    link: "/dashboard/gallery/kids",
  },
];

export default function GalleryPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row justify-center gap-8">
        {galleryData.map((item) => (
          <Link
            key={item.title}
            href={item.link}
            className="flex-1 max-w-xs rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-shadow duration-300 text-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-72 object-cover object-center rounded-2xl"
            />
            <div className="py-4">
              <h2 className="text-xl font-semibold text-gray-800">{item.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
} 