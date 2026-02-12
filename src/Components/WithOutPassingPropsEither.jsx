import { createContext, useContext } from "react";

const LevelContext = createContext(0);

export default function WithOutPassingPropsEither() {
  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-5xl mx-auto
      p-5
      bg-gradient-to-br from-gray-50 to-gray-100
      dark:from-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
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
          text-3xl md:text-4xl lg:text-5xl font-bold
          text-gray-800 dark:text-white
          mb-2
          flex items-center justify-center gap-3
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🎯</span>
          Context API Deep Dive
        </h1>
        <p
          className="
          text-sm md:text-base lg:text-lg
          text-gray-600 dark:text-gray-400
          flex items-center justify-center gap-2
          flex-wrap
        "
        >
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 rounded-full">
            ✅ Using Context
          </span>
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
            🔄 Automatic Level Detection
          </span>
          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 rounded-full">
            🚫 No Prop Drilling
          </span>
        </p>
      </div>

      {/* Main Content - Context Demo */}
      <Section>
        <Heading>🏰 Main Title (Level 1)</Heading>
        <Section>
          <Heading>📚 Section Heading (Level 2)</Heading>
          <Heading>📚 Section Heading (Level 2)</Heading>
          <Heading>📚 Section Heading (Level 2)</Heading>
          <Section>
            <Heading>📖 Sub-section Heading (Level 3)</Heading>
            <Heading>📖 Sub-section Heading (Level 3)</Heading>
            <Heading>📖 Sub-section Heading (Level 3)</Heading>
            <Section>
              <Heading>📌 Nested Sub-section (Level 4)</Heading>
              <Heading>📌 Nested Sub-section (Level 4)</Heading>
              <Heading>📌 Nested Sub-section (Level 4)</Heading>
              <Section>
                <Heading>📍 Deep Nesting (Level 5)</Heading>
                <Heading>📍 Deep Nesting (Level 5)</Heading>
              </Section>
            </Section>
          </Section>
        </Section>
      </Section>

      {/* Explanation Card - Additional Component */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mt-8 md:mt-10 lg:mt-12
        p-5 md:p-6 lg:p-7
        bg-white dark:bg-gray-800/50
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg dark:shadow-gray-900/30
        backdrop-blur-sm
      "
      >
        <h2
          className="
          text-xl md:text-2xl font-bold
          text-gray-800 dark:text-white
          mb-4
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">✨</span>
          How Context Works Here
        </h2>

        <div
          className="
          grid grid-cols-1 md:grid-cols-2
          gap-4 md:gap-5 lg:gap-6
        "
        >
          {/* Left Column - Explanation */}
          <div
            className="
            space-y-3
            p-4
            bg-gray-50 dark:bg-gray-900/30
            rounded-lg
            border border-gray-200 dark:border-gray-700
          "
          >
            <h3
              className="
              text-lg font-semibold
              text-gray-800 dark:text-white
              flex items-center gap-2
            "
            >
              <span className="text-green-500 dark:text-green-400">🔄</span>
              Automatic Level Detection
            </h3>
            <ul
              className="
              space-y-2
              text-sm md:text-base
              text-gray-600 dark:text-gray-400
            "
            >
              <li className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400 mt-1">
                  ✓
                </span>
                <span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    Section
                  </span>{" "}
                  provides level + 1
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400 mt-1">
                  ✓
                </span>
                <span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    Heading
                  </span>{" "}
                  consumes current level
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 dark:text-green-400 mt-1">
                  ✓
                </span>
                <span>
                  No{" "}
                  <code className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">
                    level
                  </code>{" "}
                  props needed!
                </span>
              </li>
            </ul>
          </div>

          {/* Right Column - Stats */}
          <div
            className="
            p-4
            bg-gray-50 dark:bg-gray-900/30
            rounded-lg
            border border-gray-200 dark:border-gray-700
          "
          >
            <h3
              className="
              text-lg font-semibold
              text-gray-800 dark:text-white
              mb-3
              flex items-center gap-2
            "
            >
              <span className="text-purple-500 dark:text-purple-400">📊</span>
              Structure Stats
            </h3>
            <div
              className="
              grid grid-cols-2 gap-3
            "
            >
              {[
                { label: "Sections", value: "5", icon: "📁", color: "blue" },
                { label: "Headings", value: "12", icon: "📄", color: "green" },
                { label: "Max Depth", value: "5", icon: "🔢", color: "purple" },
                {
                  label: "Props Saved",
                  value: "12",
                  icon: "🎉",
                  color: "pink",
                },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="
                  p-2
                  bg-white dark:bg-gray-800
                  rounded-lg
                  text-center
                  border border-gray-200 dark:border-gray-600
                "
                >
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div
                    className="
                    text-xs
                    text-gray-500 dark:text-gray-400
                  "
                  >
                    {stat.label}
                  </div>
                  <div
                    className="
                    text-lg md:text-xl font-bold
                    text-${stat.color}-600 dark:text-${stat.color}-400
                  "
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Code Preview */}
        <div
          className="
          mt-4
          p-3 md:p-4
          bg-gray-900 dark:bg-gray-950
          rounded-lg
          overflow-x-auto
        "
        >
          <pre
            className="
            text-xs md:text-sm
            text-gray-100
            font-mono
          "
          >
            {`// Context magic! No props passed ✨
<Section>
  <Heading>Auto level 1</Heading>
  <Section>
    <Heading>Auto level 2</Heading>
  </Section>
</Section>`}
          </pre>
        </div>
      </div>
    </div>
  );
}

function Section({ children }) {
  const level = useContext(LevelContext);

  return (
    <LevelContext.Provider value={level + 1}>
      <section
        className="
        relative
        min-h-fit h-auto max-h-full
        w-full
        pl-4 md:pl-6 lg:pl-8
        mt-4 md:mt-5 lg:mt-6
        mb-2 md:mb-3 lg:mb-4
        border-l-4
        transition-all duration-300
        group
      "
      >
        {/* Section Decorator */}
        <div
          className="
          absolute -left-2.5 -top-2.5
          w-5 h-5 md:w-6 md:h-6
          bg-gradient-to-br from-blue-500 to-blue-600
          dark:from-blue-600 dark:to-blue-700
          rounded-full
          flex items-center justify-center
          text-white text-xs md:text-sm
          shadow-lg
          group-hover:scale-110
          transition-transform duration-200
        "
        >
          📁
        </div>

        {/* Section Content */}
        <div
          className="
          pl-2 md:pl-3 lg:pl-4
          border-l-2 border-blue-300 dark:border-blue-600
          group-hover:border-blue-400 dark:group-hover:border-blue-500
          transition-colors duration-200
        "
        >
          {children}
        </div>

        {/* Section Level Badge */}
        <div
          className="
          absolute -right-2 top-0
          px-2 py-1
          bg-gray-100 dark:bg-gray-700
          rounded-md text-xs
          text-gray-600 dark:text-gray-400
          border border-gray-300 dark:border-gray-600
          opacity-0 group-hover:opacity-100
          transition-opacity duration-200
        "
        >
          Level {level + 1}
        </div>
      </section>
    </LevelContext.Provider>
  );
}

function Heading({ children }) {
  const level = useContext(LevelContext);

  // Base classes for all headings
  const baseClasses = `
    font-bold
    text-gray-800 dark:text-white
    mt-3 md:mt-4 lg:mt-5
    mb-1 md:mb-2
    transition-all duration-200
    hover:translate-x-1
    flex items-center gap-2
    group
  `;

  // Level-specific styling
  const levelStyles = {
    1: {
      classes:
        "text-2xl md:text-3xl lg:text-4xl border-b-2 pb-2 border-gray-300 dark:border-gray-700",
      icon: "🌟",
      iconColor: "text-yellow-500 dark:text-yellow-400",
      bgClass:
        "bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-900/20",
    },
    2: {
      classes:
        "text-xl md:text-2xl lg:text-3xl text-blue-700 dark:text-blue-300",
      icon: "📘",
      iconColor: "text-blue-600 dark:text-blue-400",
      bgClass:
        "bg-gradient-to-r from-indigo-50 to-transparent dark:from-indigo-900/20",
    },
    3: {
      classes:
        "text-lg md:text-xl lg:text-2xl text-indigo-700 dark:text-indigo-300",
      icon: "📗",
      iconColor: "text-indigo-600 dark:text-indigo-400",
      bgClass:
        "bg-gradient-to-r from-purple-50 to-transparent dark:from-purple-900/20",
    },
    4: {
      classes:
        "text-base md:text-lg lg:text-xl text-purple-700 dark:text-purple-300",
      icon: "📙",
      iconColor: "text-purple-600 dark:text-purple-400",
      bgClass:
        "bg-gradient-to-r from-pink-50 to-transparent dark:from-pink-900/20",
    },
    5: {
      classes:
        "text-sm md:text-base lg:text-lg text-pink-700 dark:text-pink-300",
      icon: "📕",
      iconColor: "text-pink-600 dark:text-pink-400",
      bgClass:
        "bg-gradient-to-r from-red-50 to-transparent dark:from-red-900/20",
    },
    6: {
      classes:
        "text-xs md:text-sm lg:text-base text-gray-700 dark:text-gray-300",
      icon: "📓",
      iconColor: "text-gray-600 dark:text-gray-400",
      bgClass:
        "bg-gradient-to-r from-gray-50 to-transparent dark:from-gray-900/20",
    },
  };

  if (level === 0) {
    return (
      <div
        className="
        p-3 md:p-4
        bg-red-100 dark:bg-red-900/30
        border-l-4 border-red-500
        text-red-700 dark:text-red-300
        rounded-r-lg
        text-sm md:text-base
        flex items-center gap-2
      "
      >
        <span className="text-lg">⚠️</span>
        Heading must be inside a Section!
      </div>
    );
  }

  if (level > 6) {
    return (
      <div
        className="
        p-3 md:p-4
        bg-yellow-100 dark:bg-yellow-900/30
        border-l-4 border-yellow-500
        text-yellow-700 dark:text-yellow-300
        rounded-r-lg
        text-sm md:text-base
        flex items-center gap-2
      "
      >
        <span className="text-lg">⚠️</span>
        Heading level {level} exceeds h6 - Consider restructuring
      </div>
    );
  }

  const style = levelStyles[level];

  // Render appropriate heading level
  switch (level) {
    case 1:
      return (
        <h1 className={`${baseClasses} ${style.classes} ${style.bgClass}`}>
          <span
            className={`text-2xl ${style.iconColor} group-hover:scale-110 transition-transform`}
          >
            {style.icon}
          </span>
          <span className="flex-1">{children}</span>
          <span
            className="
            text-xs px-2 py-1
            bg-gray-200 dark:bg-gray-700
            text-gray-700 dark:text-gray-300
            rounded-md
            opacity-0 group-hover:opacity-100
            transition-opacity
          "
          >
            h1
          </span>
        </h1>
      );
    case 2:
      return (
        <h2 className={`${baseClasses} ${style.classes} ${style.bgClass}`}>
          <span
            className={`text-xl ${style.iconColor} group-hover:scale-110 transition-transform`}
          >
            {style.icon}
          </span>
          {children}
          <span
            className="
            text-xs px-2 py-1
            bg-gray-200 dark:bg-gray-700
            text-gray-700 dark:text-gray-300
            rounded-md
            opacity-0 group-hover:opacity-100
            transition-opacity
            ml-auto
          "
          >
            h2
          </span>
        </h2>
      );
    case 3:
      return (
        <h3 className={`${baseClasses} ${style.classes} ${style.bgClass}`}>
          <span
            className={`text-lg ${style.iconColor} group-hover:scale-110 transition-transform`}
          >
            {style.icon}
          </span>
          {children}
          <span
            className="
            text-xs px-2 py-1
            bg-gray-200 dark:bg-gray-700
            text-gray-700 dark:text-gray-300
            rounded-md
            opacity-0 group-hover:opacity-100
            transition-opacity
            ml-auto
          "
          >
            h3
          </span>
        </h3>
      );
    case 4:
      return (
        <h4 className={`${baseClasses} ${style.classes} ${style.bgClass}`}>
          <span
            className={`text-base ${style.iconColor} group-hover:scale-110 transition-transform`}
          >
            {style.icon}
          </span>
          {children}
          <span
            className="
            text-xs px-2 py-1
            bg-gray-200 dark:bg-gray-700
            text-gray-700 dark:text-gray-300
            rounded-md
            opacity-0 group-hover:opacity-100
            transition-opacity
            ml-auto
          "
          >
            h4
          </span>
        </h4>
      );
    case 5:
      return (
        <h5 className={`${baseClasses} ${style.classes} ${style.bgClass}`}>
          <span
            className={`text-sm ${style.iconColor} group-hover:scale-110 transition-transform`}
          >
            {style.icon}
          </span>
          {children}
          <span
            className="
            text-xs px-2 py-1
            bg-gray-200 dark:bg-gray-700
            text-gray-700 dark:text-gray-300
            rounded-md
            opacity-0 group-hover:opacity-100
            transition-opacity
            ml-auto
          "
          >
            h5
          </span>
        </h5>
      );
    case 6:
      return (
        <h6 className={`${baseClasses} ${style.classes} ${style.bgClass}`}>
          <span
            className={`text-xs ${style.iconColor} group-hover:scale-110 transition-transform`}
          >
            {style.icon}
          </span>
          {children}
          <span
            className="
            text-xs px-2 py-1
            bg-gray-200 dark:bg-gray-700
            text-gray-700 dark:text-gray-300
            rounded-md
            opacity-0 group-hover:opacity-100
            transition-opacity
            ml-auto
          "
          >
            h6
          </span>
        </h6>
      );
    default:
      throw Error("Unknown level: " + level);
  }
}
