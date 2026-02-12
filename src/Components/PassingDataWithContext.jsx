import { createContext } from "react";

const LevelContext = createContext(1);

export default function PassingDataWithContext() {
  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-4xl mx-auto
      p-5
      bg-gradient-to-br from-gray-50 to-gray-100
      dark:from-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
      rounded-2xl shadow-xl dark:shadow-gray-900/50
      transition-all duration-300
      my-6 md:my-8 lg:my-10
    "
    >
      <h1
        className="
        text-3xl md:text-4xl font-bold text-center
        text-gray-800 dark:text-white
        mb-8 pb-4 border-b-2
        border-gray-300 dark:border-gray-700
      "
      >
        📚 Context API Example
      </h1>

      <p
        className="
        text-center text-gray-600 dark:text-gray-400
        mb-8 text-sm md:text-base
        italic
      "
      >
        Currently using{" "}
        <span className="font-bold text-blue-600 dark:text-blue-400">
          Prop Drilling
        </span>
        (Context created but not yet implemented)
      </p>

      <Section>
        <Heading level={1}>🏰 Title (h1)</Heading>
        <Section>
          <Heading level={2}>📖 Heading (h2)</Heading>
          <Heading level={2}>📖 Heading (h2)</Heading>
          <Heading level={2}>📖 Heading (h2)</Heading>
          <Section>
            <Heading level={3}>📌 Sub-heading (h3)</Heading>
            <Heading level={3}>📌 Sub-heading (h3)</Heading>
            <Heading level={3}>📌 Sub-heading (h3)</Heading>
            <Section>
              <Heading level={4}>📍 Sub-sub-heading (h4)</Heading>
              <Heading level={4}>📍 Sub-sub-heading (h4)</Heading>
              <Heading level={4}>📍 Sub-sub-heading (h4)</Heading>
            </Section>
          </Section>
        </Section>
      </Section>

      {/* Info Card - Additional Component with Responsive Margins */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mt-8 md:mt-10 lg:mt-12
        p-5
        bg-white dark:bg-gray-800/50
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg dark:shadow-gray-900/30
      "
      >
        <h3
          className="
          text-lg md:text-xl font-semibold
          text-gray-800 dark:text-white
          mb-3
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">💡</span>
          About This Demo
        </h3>
        <p
          className="
          text-sm md:text-base
          text-gray-600 dark:text-gray-400
          leading-relaxed
        "
        >
          This example demonstrates{" "}
          <span className="font-bold text-blue-600 dark:text-blue-400">
            prop drilling
          </span>{" "}
          - manually passing the{" "}
          <code className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-pink-600 dark:text-pink-400">
            level
          </code>{" "}
          prop to each Heading component. The Context is created but not yet
          implemented. With Context, the level would be automatically determined
          by nesting depth!
        </p>

        {/* Stats Grid - Responsive */}
        <div
          className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
          gap-4
          mt-5
        "
        >
          {[
            { label: "Sections", value: "4", icon: "📁" },
            { label: "Headings", value: "10", icon: "📄" },
            { label: "Nesting Depth", value: "4", icon: "🔢" },
            { label: "Prop Drilling", value: "10 props", icon: "🕳️" },
          ].map((stat, index) => (
            <div
              key={index}
              className="
              p-3
              bg-gray-50 dark:bg-gray-700/30
              rounded-lg
              text-center
              border border-gray-200 dark:border-gray-600
            "
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {stat.label}
              </div>
              <div
                className="
                text-lg font-bold
                text-gray-800 dark:text-white
              "
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Section({ children }) {
  return (
    <section
      className="
      relative
      min-h-fit h-auto max-h-full
      w-full
      pl-4 md:pl-6 lg:pl-8
      mt-4 md:mt-5 lg:mt-6
      border-l-4
      border-blue-300 dark:border-blue-600
      bg-gradient-to-r from-blue-50/50 to-transparent
      dark:from-blue-900/20 dark:to-transparent
      rounded-r-xl
      transition-all duration-200
      hover:border-blue-400 dark:hover:border-blue-500
    "
    >
      {/* Section indicator */}
      <div
        className="
        absolute -left-3 -top-3
        w-6 h-6
        bg-blue-500 dark:bg-blue-600
        rounded-full
        flex items-center justify-center
        text-white text-xs
        shadow-md
      "
      >
        📁
      </div>
      {children}
    </section>
  );
}

function Heading({ level, children }) {
  // Base classes for all headings
  const baseClasses = `
    font-bold
    text-gray-800 dark:text-white
    mt-4 mb-2
    transition-colors duration-200
    hover:text-blue-600 dark:hover:text-blue-400
    flex items-center gap-2
  `;

  // Level-specific classes
  const levelClasses = {
    1: "text-3xl md:text-4xl lg:text-5xl border-b-2 pb-2 border-gray-300 dark:border-gray-700",
    2: "text-2xl md:text-3xl lg:text-4xl text-blue-700 dark:text-blue-300",
    3: "text-xl md:text-2xl lg:text-3xl text-indigo-700 dark:text-indigo-300 ml-2",
    4: "text-lg md:text-xl lg:text-2xl text-purple-700 dark:text-purple-300 ml-4",
    5: "text-base md:text-lg lg:text-xl text-pink-700 dark:text-pink-300 ml-6",
    6: "text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-400 ml-8",
  };

  const iconMap = {
    1: "🌟",
    2: "📘",
    3: "📗",
    4: "📙",
    5: "📕",
    6: "📓",
  };

  switch (level) {
    case 1:
      return (
        <h1 className={`${baseClasses} ${levelClasses[1]}`}>
          <span className="text-2xl">{iconMap[1]}</span>
          {children}
        </h1>
      );
    case 2:
      return (
        <h2 className={`${baseClasses} ${levelClasses[2]}`}>
          <span className="text-xl">{iconMap[2]}</span>
          {children}
        </h2>
      );
    case 3:
      return (
        <h3 className={`${baseClasses} ${levelClasses[3]}`}>
          <span className="text-lg">{iconMap[3]}</span>
          {children}
        </h3>
      );
    case 4:
      return (
        <h4 className={`${baseClasses} ${levelClasses[4]}`}>
          <span className="text-base">{iconMap[4]}</span>
          {children}
        </h4>
      );
    case 5:
      return (
        <h5 className={`${baseClasses} ${levelClasses[5]}`}>
          <span className="text-sm">{iconMap[5]}</span>
          {children}
        </h5>
      );
    case 6:
      return (
        <h6 className={`${baseClasses} ${levelClasses[6]}`}>
          <span className="text-xs">{iconMap[6]}</span>
          {children}
        </h6>
      );
    default:
      throw Error("Unknown level: " + level);
  }
}
