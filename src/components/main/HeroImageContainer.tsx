import { Heart } from "lucide-react";

const HeroImageContainer = () => {
  return (
    <div className="relative">
      <img
        src="https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg?auto=compress&cs=tinysrgb&w=800"
        alt="papagan"
        className="rounded-2xl shadow-2xl"
      />
      <div className="absolute -bottom-6 bg-white -left-6 rounded-xl p-4 shadow-xl">
        <div className="flex items-center gap-4">
          <Heart className="text-orange-600" />
          <div className="">
            <div className="font-semibold text-gray-900">Uzman bakımın</div>
            <div className="text-sm text-gray-600">7+ yıl deneyim</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroImageContainer;
