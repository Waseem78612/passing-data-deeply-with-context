import { useState, useContext, createContext } from "react";

// Create the context
const ImageSizeContext = createContext(100);

export default function ReplacePropDrillingWithContext() {
  const [isLarge, setIsLarge] = useState(false);
  const imageSize = isLarge ? 150 : 100;

  return (
    <ImageSizeContext.Provider value={imageSize}>
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full max-w-6xl mx-auto
        p-5
        bg-gradient-to-br from-gray-50 to-gray-100
        dark:from-gray-900 dark:to-gray-800
        rounded-2xl shadow-xl dark:shadow-gray-900/50
        transition-all duration-300
        my-6 md:my-8 lg:my-10
      "
      >
        {/* Header Section */}
        <div
          className="
          text-center mb-8 md:mb-10 lg:mb-12
          pb-4 md:pb-5 lg:pb-6
          border-b-2 border-gray-300 dark:border-gray-700
        "
        >
          <h1
            className="
            text-2xl md:text-3xl lg:text-4xl font-bold
            text-gray-800 dark:text-white
            mb-3
            flex items-center justify-center gap-3
          "
          >
            <span className="text-blue-500 dark:text-blue-400">🌍</span>
            Colorful Places Around the World
          </h1>
          <p
            className="
            text-sm md:text-base lg:text-lg
            text-gray-600 dark:text-gray-400
            flex items-center justify-center gap-2 flex-wrap
          "
          >
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              🎯 Context API
            </span>
            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
              📸 Image Size: {imageSize}px
            </span>
          </p>
        </div>

        {/* Checkbox Control */}
        <div
          className="
          mb-8 md:mb-10 lg:mb-12
          p-4 md:p-5 lg:p-6
          bg-white dark:bg-gray-800/50
          rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-lg dark:shadow-gray-900/30
        "
        >
          <label
            className="
            flex items-center gap-3 cursor-pointer
            text-gray-700 dark:text-gray-300
            font-medium
          "
          >
            <div className="relative">
              <input
                type="checkbox"
                checked={isLarge}
                onChange={(e) => {
                  setIsLarge(e.target.checked);
                }}
                className="
                  w-5 h-5 md:w-6 md:h-6
                  text-blue-600 dark:text-blue-400
                  bg-white dark:bg-gray-700
                  border-gray-300 dark:border-gray-600
                  rounded-md
                  focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400
                  focus:ring-offset-2 dark:focus:ring-offset-gray-800
                  cursor-pointer
                  transition-all duration-200
                "
              />
            </div>
            <span
              className="
              text-base md:text-lg
              flex items-center gap-2
            "
            >
              <span className="text-xl">🖼️</span>
              Use large images ({imageSize} × {imageSize}px)
            </span>
          </label>
        </div>

        {/* Places List */}
        <div
          className="
          min-h-fit h-auto max-h-full
          w-full
        "
        >
          <List />
        </div>

        {/* Stats Footer */}
        <div
          className="
          min-h-fit h-auto max-h-full
          w-full
          mt-8 md:mt-10 lg:mt-12
          p-4 md:p-5 lg:p-6
          bg-white dark:bg-gray-800/50
          rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-lg dark:shadow-gray-900/30
          grid grid-cols-2 md:grid-cols-4 gap-4
        "
        >
          <div className="text-center">
            <div className="text-2xl md:text-3xl mb-1">📍</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Places
            </div>
            <div className="text-lg md:text-xl font-bold text-gray-800 dark:text-white">
              {places.length}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl mb-1">📸</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Image Size
            </div>
            <div className="text-lg md:text-xl font-bold text-blue-600 dark:text-blue-400">
              {imageSize}px
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl mb-1">🎨</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Colors
            </div>
            <div className="text-lg md:text-xl font-bold text-purple-600 dark:text-purple-400">
              7+
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl mb-1">🔄</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Context
            </div>
            <div className="text-lg md:text-xl font-bold text-green-600 dark:text-green-400">
              Active
            </div>
          </div>
        </div>
      </div>
    </ImageSizeContext.Provider>
  );
}

function List() {
  const listItems = places.map((place, index) => (
    <li
      key={place.id}
      className="
        min-h-fit h-auto max-h-full
        w-full
        mb-6 md:mb-7 lg:mb-8
        p-4 md:p-5 lg:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-md hover:shadow-xl
        transition-all duration-300
        hover:scale-[1.02] hover:border-blue-300 dark:hover:border-blue-700
        group
      "
    >
      <div className="flex items-start gap-2 mb-2">
        <span
          className="
          px-2 py-1
          text-xs font-bold
          bg-blue-100 dark:bg-blue-900/30
          text-blue-700 dark:text-blue-300
          rounded-full
        "
        >
          #{index + 1}
        </span>
      </div>
      <Place place={place} />
    </li>
  ));

  return (
    <ul
      className="
      space-y-4 md:space-y-5 lg:space-y-6
      w-full
    "
    >
      {listItems}
    </ul>
  );
}

function Place({ place }) {
  return (
    <div
      className="
      flex flex-col md:flex-row
      gap-4 md:gap-5 lg:gap-6
      items-start
    "
    >
      {/* Image Container */}
      <div
        className="
        flex-shrink-0
        transition-transform duration-300
        group-hover:scale-105
      "
      >
        <PlaceImage place={place} />
      </div>

      {/* Content Container */}
      <div
        className="
        flex-1
        space-y-2
      "
      >
        <h2
          className="
          text-lg md:text-xl lg:text-2xl font-bold
          text-gray-800 dark:text-white
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🏠</span>
          {place.name}
        </h2>
        <p
          className="
          text-sm md:text-base lg:text-lg
          text-gray-600 dark:text-gray-300
          leading-relaxed
        "
        >
          {place.description}
        </p>

        {/* Location Badge */}
        <div
          className="
          inline-flex items-center gap-1
          mt-2
          px-3 py-1.5
          bg-gray-100 dark:bg-gray-700
          rounded-full
          text-xs md:text-sm
          text-gray-600 dark:text-gray-400
        "
        >
          <span className="text-blue-500 dark:text-blue-400">📍</span>
          Place ID: {place.id}
        </div>
      </div>
    </div>
  );
}

function PlaceImage({ place }) {
  const imageSize = useContext(ImageSizeContext);

  return (
    <div
      className="
      relative
      rounded-lg
      overflow-hidden
      shadow-lg
      group/image
    "
    >
      <img
        src={getImageUrl(place)}
        alt={place.name}
        width={imageSize}
        height={imageSize}
        className="
          rounded-lg
          object-cover
          transition-all duration-500
          group-hover/image:scale-110
          group-hover/image:rotate-1
        "
        style={{
          width: `${imageSize}px`,
          height: `${imageSize}px`,
        }}
      />

      {/* Image Overlay on Hover */}
      <div
        className="
        absolute inset-0
        bg-gradient-to-t from-black/50 to-transparent
        opacity-0 group-hover/image:opacity-100
        transition-opacity duration-300
        flex items-end justify-center
        pb-2
      "
      >
        <span
          className="
          text-white text-xs
          px-2 py-1
          bg-black/50
          rounded-full
          backdrop-blur-sm
        "
        >
          {imageSize} × {imageSize}
        </span>
      </div>
    </div>
  );
}

// Places data (unchanged)
const places = [
  {
    id: 0,
    name: "Bo-Kaap in Cape Town, South Africa",
    description:
      "The tradition of choosing bright colors for houses began in the late 20th century.",
    imageId: "K9HVAGH",
  },
  {
    id: 1,
    name: "Rainbow Village in Taichung, Taiwan",
    description:
      "To save the houses from demolition, Huang Yung-Fu, a local resident, painted all 1,200 of them in 1924.",
    imageId: "9EAYZrt",
  },
  {
    id: 2,
    name: "Macromural de Pachuca, Mexico",
    description:
      "One of the largest murals in the world covering homes in a hillside neighborhood.",
    imageId: "DgXHVwu",
  },
  {
    id: 3,
    name: "Selarón Staircase in Rio de Janeiro, Brazil",
    description:
      'This landmark was created by Jorge Selarón, a Chilean-born artist, as a "tribute to the Brazilian people."',
    imageId: "aeO3rpI",
  },
  {
    id: 4,
    name: "Burano, Italy",
    description:
      "The houses are painted following a specific color system dating back to 16th century.",
    imageId: "kxsph5C",
  },
  {
    id: 5,
    name: "Chefchaouen, Marocco",
    description:
      "There are a few theories on why the houses are painted blue, including that the color repels mosquitos or that it symbolizes sky and heaven.",
    imageId: "rTqKo46",
  },
  {
    id: 6,
    name: "Gamcheon Culture Village in Busan, South Korea",
    description:
      "In 2009, the village was converted into a cultural hub by painting the houses and featuring exhibitions and art installations.",
    imageId: "ZfQOOzf",
  },
];

function getImageUrl(place) {
  return "https://i.imgur.com/" + place.imageId + "l.jpg";
}
