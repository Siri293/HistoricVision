import { Star, MapPin } from "lucide-react";

type Props = {
  image: string;
  name: string;
  country: string;
  era: string;
  rating: number;
};

export default function MonumentCard({
  image,
  name,
  country,
  era,
  rating,
}: Props) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">

      <div className="h-64 overflow-hidden">

        <img
          src={image}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />

      </div>

      <div className="p-6">

        <h2 className="text-2xl font-bold">
          {name}
        </h2>

        <div className="flex items-center text-gray-500 mt-3">

          <MapPin size={16} />

          <span className="ml-2">
            {country}
          </span>

        </div>

        <div className="mt-2 text-blue-600 font-semibold">

          {era}

        </div>

        <div className="flex items-center mt-5">

          <Star className="text-yellow-500" fill="gold" />

          <span className="ml-2 font-bold">

            {rating}% AI Match

          </span>

        </div>

      </div>

    </div>
  );
}