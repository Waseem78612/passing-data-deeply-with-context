import { useContext, createContext } from "react";

const LevelContext = createContext(0);

export default function ContextPassesThroughIntermediateComponents() {
  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-6xl mx-auto
      p-5
      bg-gradient-to-br from-gray-50 to-gray-100
      dark:from-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
      rounded-2xl shadow-xl dark:shadow-gray-900/50
      transition-all duration-300
      my-6 md:my-8 lg:my-10
    "
    >
      {/* Header */}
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
          mb-3
          flex items-center justify-center gap-3
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🔄</span>
          Context Flow Demo
        </h1>
        <p
          className="
          text-sm md:text-base lg:text-lg
          text-gray-600 dark:text-gray-400
          flex items-center justify-center gap-2 flex-wrap
        "
        >
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 rounded-full">
            📦 Context Provider
          </span>
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
            🎯 Automatic Levels
          </span>
          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 rounded-full">
            ⚡ No Prop Drilling
          </span>
        </p>
      </div>

      {/* Main Content */}
      <Section>
        <Heading>👤 My Profile</Heading>
        <Post title="Hello traveller!" body="Read about my adventures." />
        <AllPosts />
      </Section>

      {/* Context Flow Visualization */}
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
          <span className="text-blue-500 dark:text-blue-400">🔄</span>
          How Context Flows
        </h2>

        <div
          className="
          grid grid-cols-1 lg:grid-cols-2
          gap-4 md:gap-5 lg:gap-6
        "
        >
          {/* Explanation */}
          <div
            className="
            space-y-4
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
              <span className="text-green-500 dark:text-green-400">✨</span>
              Context Magic
            </h3>
            <ul className="space-y-3">
              {[
                "Context bypasses intermediate components",
                "Each Section provides level + 1",
                "Heading automatically reads current level",
                "No props passed through components",
                "AllPosts, RecentPosts, Post don't touch context",
              ].map((item, i) => (
                <li
                  key={i}
                  className="
                  flex items-start gap-2
                  text-sm md:text-base
                  text-gray-600 dark:text-gray-400
                "
                >
                  <span className="text-blue-500 dark:text-blue-400 mt-1">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Level Tree */}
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
              <span className="text-purple-500 dark:text-purple-400">🌳</span>
              Level Tree
            </h3>
            <div
              className="
              font-mono text-xs md:text-sm
              space-y-2
            "
            >
              <div className="text-blue-600 dark:text-blue-400">
                Section (Level 1)
              </div>
              <div className="pl-4">├── Heading (h1)</div>
              <div className="pl-4">├── Post → Section (Level 2 - Fancy)</div>
              <div className="pl-8">│ └── Heading (h2)</div>
              <div className="pl-4">└── AllPosts → Section (Level 2)</div>
              <div className="pl-8"> ├── Heading (h2)</div>
              <div className="pl-8"> └── RecentPosts → Section (Level 3)</div>
              <div className="pl-12"> ├── Heading (h3)</div>
              <div className="pl-12"> └── Post → Section (Level 4 - Fancy)</div>
              <div className="pl-16"> └── Heading (h4)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AllPosts() {
  return (
    <Section>
      <Heading>📱 Posts</Heading>
      <RecentPosts />
    </Section>
  );
}

function RecentPosts() {
  return (
    <Section>
      <Heading>🕐 Recent Posts</Heading>
      <Post title="Flavors of Lisbon" body="...those pastéis de nata!" />
      <Post title="Buenos Aires in the rhythm of tango" body="I loved it!" />
    </Section>
  );
}

function Post({ title, body }) {
  return (
    <Section isFancy={true}>
      <Heading>{title}</Heading>
      <p
        className="
        mt-2 text-sm md:text-base
        text-gray-600 dark:text-gray-400
        italic
        leading-relaxed
      "
      >
        {body}
      </p>
    </Section>
  );
}

function Section({ children, isFancy }) {
  const level = useContext(LevelContext);

  const baseClasses = `
    relative
    min-h-fit h-auto max-h-full
    w-full
    pl-4 md:pl-5 lg:pl-6
    mt-4 md:mt-5 lg:mt-6
    mb-2 md:mb-3 lg:mb-4
    transition-all duration-300
    group
  `;

  const fancyClasses = isFancy
    ? `
    bg-gradient-to-r from-amber-50/50 to-transparent
    dark:from-amber-900/20 dark:to-transparent
    rounded-r-xl
    border-l-4 border-amber-400 dark:border-amber-600
    hover:border-amber-500 dark:hover:border-amber-500
  `
    : `
    border-l-4 border-blue-400 dark:border-blue-600
    hover:border-blue-500 dark:hover:border-blue-500
  `;

  return (
    <LevelContext.Provider value={level + 1}>
      <section className={`${baseClasses} ${fancyClasses}`}>
        {/* Section Decorator */}
        <div
          className={`
          absolute -left-2.5 -top-2.5
          w-6 h-6 md:w-7 md:h-7
          rounded-full
          flex items-center justify-center
          text-white text-xs md:text-sm
          shadow-lg
          group-hover:scale-110
          transition-transform duration-200
          ${
            isFancy
              ? "bg-gradient-to-br from-amber-500 to-amber-600 dark:from-amber-600 dark:to-amber-700"
              : "bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700"
          }
        `}
        >
          {isFancy ? "✨" : "📁"}
        </div>

        {/* Level Badge */}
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
          z-10
        "
        >
          Level {level + 1} {isFancy ? "✨ Fancy" : ""}
        </div>

        {/* Content */}
        <div
          className="
          pl-2 md:pl-3 lg:pl-4
          border-l-2
          transition-colors duration-200
          ${isFancy 
            ? 'border-amber-300 dark:border-amber-600 group-hover:border-amber-400' 
            : 'border-blue-300 dark:border-blue-600 group-hover:border-blue-400'
          }
        "
        >
          {children}
        </div>
      </section>
    </LevelContext.Provider>
  );
}

function Heading({ children }) {
  const level = useContext(LevelContext);

  const baseClasses = `
    font-bold
    text-gray-800 dark:text-white
    mt-3 md:mt-4 lg:mt-5
    mb-1 md:mb-2
    transition-all duration-200
    hover:translate-x-1
    flex items-center gap-2
    group/heading
  `;

  const levelStyles = {
    1: {
      classes:
        "text-2xl md:text-3xl lg:text-4xl border-b-2 pb-2 border-gray-300 dark:border-gray-700",
      icon: "🌟",
      color: "text-yellow-500 dark:text-yellow-400",
      bg: "bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-900/20",
    },
    2: {
      classes: "text-xl md:text-2xl lg:text-3xl",
      icon: "📘",
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-gradient-to-r from-indigo-50 to-transparent dark:from-indigo-900/20",
    },
    3: {
      classes: "text-lg md:text-xl lg:text-2xl",
      icon: "📗",
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-gradient-to-r from-purple-50 to-transparent dark:from-purple-900/20",
    },
    4: {
      classes: "text-base md:text-lg lg:text-xl",
      icon: "📙",
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-gradient-to-r from-pink-50 to-transparent dark:from-pink-900/20",
    },
    5: {
      classes: "text-sm md:text-base lg:text-lg",
      icon: "📕",
      color: "text-pink-600 dark:text-pink-400",
      bg: "bg-gradient-to-r from-red-50 to-transparent dark:from-red-900/20",
    },
    6: {
      classes: "text-xs md:text-sm lg:text-base",
      icon: "📓",
      color: "text-gray-600 dark:text-gray-400",
      bg: "bg-gradient-to-r from-gray-50 to-transparent dark:from-gray-900/20",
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
        Heading level {level} exceeds h6
      </div>
    );
  }

  const style = levelStyles[level];
  const HeadingTag = `h${level}`;

  return (
    <HeadingTag
      className={`
      ${baseClasses}
      ${style.classes}
      ${style.bg}
    `}
    >
      <span
        className={`
        text-2xl ${style.color}
        group-hover/heading:scale-110
        transition-transform duration-200
      `}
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
        opacity-0 group-hover/heading:opacity-100
        transition-opacity duration-200
      "
      >
        h{level}
      </span>
    </HeadingTag>
  );
}
