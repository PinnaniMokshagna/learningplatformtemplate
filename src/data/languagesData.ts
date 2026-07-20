export interface Question {
  id: string;
  type: 'multiple-choice' | 'fill-blank' | 'code-output' | 'syntax-fix';
  prompt: string;
  codeBlock?: string;
  options?: string[];
  correctAnswer: string;
  hint: string;
}

export interface Lesson {
  id: string;
  title: string;
  durationMin: number;
  description: string;
}

export interface Language {
  id: string;
  name: string;
  type: 'spoken' | 'programming';
  icon: string;
  themeColor: string; // CSS custom property naming
  gradient: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: Lesson[];
  exercises: Question[];
}

export const languagesData: Language[] = [
  {
    id: 'python',
    name: 'Python',
    type: 'programming',
    icon: 'Terminal',
    themeColor: '--clr-python',
    gradient: 'linear-gradient(135deg, #306998 0%, #ffd43b 100%)',
    description: 'Learn Python, the most popular and versatile programming language for AI, web development, and data science.',
    difficulty: 'Beginner',
    lessons: [
      { id: 'py-1', title: 'Variables & Data Types', durationMin: 10, description: 'Learn how to store data using variables, numbers, strings, and booleans.' },
      { id: 'py-2', title: 'Control Flow (if-else)', durationMin: 12, description: 'Direct your code execution using logical conditions and branching.' },
      { id: 'py-3', title: 'Lists & Loops', durationMin: 15, description: 'Iterate over sequences of items using for-loops, while-loops, and list comprehensions.' },
      { id: 'py-4', title: 'Functions & Modules', durationMin: 15, description: 'Write reusable code blocks, define arguments, and import libraries.' },
    ],
    exercises: [
      {
        id: 'py-q1',
        type: 'code-output',
        prompt: 'What is the output of this Python script?',
        codeBlock: `x = [1, 2, 3]\ny = [val * 2 for val in x if val > 1]\nprint(y)`,
        options: ['[2, 4, 6]', '[4, 6]', '[1, 4, 6]', '[2, 3]'],
        correctAnswer: '[4, 6]',
        hint: 'List comprehension filters values first: val > 1 leaves 2 and 3, which are then multiplied by 2.'
      },
      {
        id: 'py-q2',
        type: 'syntax-fix',
        prompt: 'Fix the syntax error in this Python function definition.',
        codeBlock: `def greet_user(name)\n  print("Hello, " + name)`,
        options: [
          'def greet_user(name):',
          'function greet_user(name):',
          'def greet_user name:',
          'greet_user(name):'
        ],
        correctAnswer: 'def greet_user(name):',
        hint: 'Python functions require a colon (:) at the end of the def statement.'
      },
      {
        id: 'py-q3',
        type: 'multiple-choice',
        prompt: 'Which data type is mutable in Python?',
        options: ['Tuple', 'String', 'List', 'Integer'],
        correctAnswer: 'List',
        hint: 'A mutable object can change its content after creation. Lists allow appending and item replacement.'
      }
    ]
  },
  {
    id: 'java',
    name: 'Java',
    type: 'programming',
    icon: 'Coffee',
    themeColor: '--clr-java',
    gradient: 'linear-gradient(135deg, #f89820 0%, #5382a1 100%)',
    description: 'Learn Java, a high-level, class-based, object-oriented language designed to run anywhere via JVM.',
    difficulty: 'Intermediate',
    lessons: [
      { id: 'java-1', title: 'Java Syntax & Classes', durationMin: 12, description: 'Learn class structures, public static void main, types, and compiling.' },
      { id: 'java-2', title: 'Object-Oriented Programming', durationMin: 18, description: 'Master Inheritance, Polymorphism, Encapsulation, and Abstraction.' },
      { id: 'java-3', title: 'Arrays & ArrayLists', durationMin: 14, description: 'Work with static arrays and dynamic container structures.' },
      { id: 'java-4', title: 'Exception Handling', durationMin: 12, description: 'Handle runtime failures using try-catch blocks and throws definitions.' }
    ],
    exercises: [
      {
        id: 'java-q1',
        type: 'multiple-choice',
        prompt: 'Which keyword is used to establish inheritance between classes in Java?',
        options: ['inherits', 'implements', 'extends', 'super'],
        correctAnswer: 'extends',
        hint: 'A subclass extends a superclass to inherit its fields and methods.'
      },
      {
        id: 'java-q2',
        type: 'code-output',
        prompt: 'What will this Java statement print?',
        codeBlock: `String s = "Lingo";\ns.concat("Code");\nSystem.out.println(s);`,
        options: ['LingoCode', 'Lingo', 'Code', 'Error'],
        correctAnswer: 'Lingo',
        hint: 'Strings are immutable in Java! concat() returns a new string, but does not modify s.'
      }
    ]
  },
  {
    id: 'c',
    name: 'C',
    type: 'programming',
    icon: 'Cpu',
    themeColor: '--clr-c',
    gradient: 'linear-gradient(135deg, #a8b9cc 0%, #3f4f6b 100%)',
    description: 'Master C, the foundation of modern computing. Control memory, pointers, structures, and CPU execution.',
    difficulty: 'Advanced',
    lessons: [
      { id: 'c-1', title: 'Introduction to Memory & Variables', durationMin: 15, description: 'Understand bytes, memory cells, and data allocation in C.' },
      { id: 'c-2', title: 'Pointers & Address Arithmetic', durationMin: 22, description: 'Learn pointers, dereferencing, and using addresses directly.' },
      { id: 'c-3', title: 'Dynamic Memory Allocation', durationMin: 18, description: 'Allocate heap memory dynamically with malloc, calloc, and free.' },
      { id: 'c-4', title: 'Structs & File I/O', durationMin: 15, description: 'Group diverse data attributes using structs and write data to files.' }
    ],
    exercises: [
      {
        id: 'c-q1',
        type: 'code-output',
        prompt: 'What is the output of this C code block?',
        codeBlock: `int x = 10;\nint *p = &x;\n*p = 20;\nprintf("%d", x);`,
        options: ['10', '20', 'Address of x', 'Compiler Error'],
        correctAnswer: '20',
        hint: 'p holds the address of x. Dereferencing p (*p) modifies the value stored in x.'
      },
      {
        id: 'c-q2',
        type: 'multiple-choice',
        prompt: 'Which function is used to release dynamically allocated heap memory in C?',
        options: ['delete', 'release', 'free', 'malloc'],
        correctAnswer: 'free',
        hint: 'C requires manual memory management. free() returns malloc-ed blocks back to the system.'
      }
    ]
  },
  {
    id: 'cpp',
    name: 'C++',
    type: 'programming',
    icon: 'Layers',
    themeColor: '--clr-cpp',
    gradient: 'linear-gradient(135deg, #00599c 0%, #008080 100%)',
    description: 'Learn C++, extending C with objects, templates, standard template library (STL), and advanced memory management.',
    difficulty: 'Advanced',
    lessons: [
      { id: 'cpp-1', title: 'C++ Basics & I/O Streams', durationMin: 10, description: 'Learn namespaces, std::cout, std::cin, and header files.' },
      { id: 'cpp-2', title: 'Classes & Operator Overloading', durationMin: 18, description: 'Define class constructors, destructors, and overload operators.' },
      { id: 'cpp-3', title: 'Standard Template Library (STL)', durationMin: 15, description: 'Work with vector, map, set, and standard algorithms.' },
      { id: 'cpp-4', title: 'Smart Pointers & RAII', durationMin: 20, description: 'Control memory lifecycles safely using unique_ptr, shared_ptr, and RAII.' }
    ],
    exercises: [
      {
        id: 'cpp-q1',
        type: 'multiple-choice',
        prompt: 'Which STL container stores unique key-value pairs sorted automatically by keys?',
        options: ['std::vector', 'std::list', 'std::map', 'std::unordered_map'],
        correctAnswer: 'std::map',
        hint: 'std::map is usually implemented as a Red-Black Tree, which maintains its keys in sorted order.'
      },
      {
        id: 'cpp-q2',
        type: 'syntax-fix',
        prompt: 'Correct the syntax to allocate a single dynamic integer in C++ using new.',
        codeBlock: `int *ptr = malloc(sizeof(int)); // Convert to C++`,
        options: [
          'int *ptr = new int;',
          'int *ptr = new(int);',
          'int ptr = new int;',
          'int *ptr = make_unique<int>();'
        ],
        correctAnswer: 'int *ptr = new int;',
        hint: 'The C++ new operator allocates memory on the free store, returning a typed pointer.'
      }
    ]
  },
  {
    id: 'html',
    name: 'HTML',
    type: 'programming',
    icon: 'Layout',
    themeColor: '--clr-html',
    gradient: 'linear-gradient(135deg, #e34c26 0%, #f06529 100%)',
    description: 'Learn HyperText Markup Language, the backbone of all websites. Define headers, forms, articles, and SEO structures.',
    difficulty: 'Beginner',
    lessons: [
      { id: 'html-1', title: 'Introduction & Page Anatomy', durationMin: 8, description: 'Learn html, head, body tags and document declarations.' },
      { id: 'html-2', title: 'Semantic Tags & Structure', durationMin: 10, description: 'Build accessible layouts using header, nav, main, section, and footer.' },
      { id: 'html-3', title: 'Forms & User Inputs', durationMin: 12, description: 'Create interactive forms, text inputs, radio selectors, and buttons.' },
      { id: 'html-4', title: 'Images & Anchor Hyperlinks', durationMin: 10, description: 'Insert responsive media assets and link pages together.' }
    ],
    exercises: [
      {
        id: 'html-q1',
        type: 'multiple-choice',
        prompt: 'Which HTML tag represents a semantic article or self-contained content card?',
        options: ['<div>', '<section>', '<article>', '<aside>'],
        correctAnswer: '<article>',
        hint: 'The <article> tag specifies independent, self-contained content that makes sense on its own.'
      },
      {
        id: 'html-q2',
        type: 'fill-blank',
        prompt: 'Complete the image markup: <img ____="logo.png" alt="Company Logo">',
        options: ['href', 'src', 'url', 'source'],
        correctAnswer: 'src',
        hint: '"src" stands for source. It defines the path to the image resource.'
      }
    ]
  },
  {
    id: 'css',
    name: 'CSS',
    type: 'programming',
    icon: 'Palette',
    themeColor: '--clr-css',
    gradient: 'linear-gradient(135deg, #264de4 0%, #2965f1 100%)',
    description: 'Style your layouts with Cascading Style Sheets. Learn flexbox, grid, animations, and color design tokens.',
    difficulty: 'Beginner',
    lessons: [
      { id: 'css-1', title: 'CSS Basics & Selectors', durationMin: 8, description: 'Apply styles using classes, IDs, attributes, and tags.' },
      { id: 'css-2', title: 'Box Model & Layout Reset', durationMin: 10, description: 'Control borders, margins, padding, and box sizing.' },
      { id: 'css-3', title: 'Flexbox Layouts', durationMin: 14, description: 'Align and distribute elements in one-dimensional rows or columns.' },
      { id: 'css-4', title: 'CSS Grid Layouts', durationMin: 15, description: 'Build two-dimensional grids with rows and columns easily.' }
    ],
    exercises: [
      {
        id: 'css-q1',
        type: 'multiple-choice',
        prompt: 'Which property sets an element to a flexbox container in CSS?',
        options: ['position: flex;', 'display: flexbox;', 'display: flex;', 'flex-flow: row;'],
        correctAnswer: 'display: flex;',
        hint: 'Setting display to flex initializes a Flex Formatting Context for its direct children.'
      },
      {
        id: 'css-q2',
        type: 'code-output',
        prompt: 'Given display:flex, what does justify-content: center; do?',
        options: [
          'Aligns children vertically in the middle',
          'Aligns children horizontally in the center along the main axis',
          'Centers the flex container on the screen',
          'Wraps children to a new line'
        ],
        correctAnswer: 'Aligns children horizontally in the center along the main axis',
        hint: 'justify-content aligns items along the main axis (horizontal by default), while align-items aligns along the cross axis.'
      }
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    type: 'programming',
    icon: 'Code',
    themeColor: '--clr-js',
    gradient: 'linear-gradient(135deg, #f7df1e 0%, #ff8c00 100%)',
    description: 'The language of the web. Build interactive client-side interfaces and dynamic server architectures.',
    difficulty: 'Intermediate',
    lessons: [
      { id: 'js-1', title: 'Modern ES6+ Features', durationMin: 10, description: 'Learn arrow functions, destructuring, template literals, and spread operator.' },
      { id: 'js-2', title: 'Promises & Async/Await', durationMin: 15, description: 'Handle asynchronous operations smoothly without callback hell.' },
      { id: 'js-3', title: 'DOM Manipulation', durationMin: 15, description: 'Interact with and modify elements on a webpage dynamically.' },
      { id: 'js-4', title: 'Event Loop & Scope', durationMin: 18, description: 'Understand scopes, closures, call stack, and microtask queues.' }
    ],
    exercises: [
      {
        id: 'js-q1',
        type: 'code-output',
        prompt: 'What is the value of result after this code runs?',
        codeBlock: `const numbers = [1, 2, 3];\nconst result = numbers.map(x => x * 2).filter(x => x > 4);\nconsole.log(result);`,
        options: ['[2, 4, 6]', '[4, 6]', '[6]', '[]'],
        correctAnswer: '[6]',
        hint: 'map doubles numbers to [2, 4, 6], and filter keeps values strictly greater than 4, leaving only 6.'
      },
      {
        id: 'js-q2',
        type: 'multiple-choice',
        prompt: 'Which operator checks for both value and type equality in JavaScript?',
        options: ['==', '=', '===', '!='],
        correctAnswer: '===',
        hint: 'The strict equality operator (===) checks equivalence without performing implicit type conversion.'
      }
    ]
  },
  {
    id: 'sql',
    name: 'SQL',
    type: 'programming',
    icon: 'Database',
    themeColor: '--clr-sql',
    gradient: 'linear-gradient(135deg, #00758f 0%, #f29111 100%)',
    description: 'Learn Structured Query Language to read, join, write, and analyze relational database schemas.',
    difficulty: 'Beginner',
    lessons: [
      { id: 'sql-1', title: 'SELECT & Basic Filtering', durationMin: 10, description: 'Retrieve rows and filter records using WHERE, LIKE, and IN statements.' },
      { id: 'sql-2', title: 'Aggregating Data', durationMin: 12, description: 'Calculate totals, averages, and group outputs using GROUP BY and HAVING.' },
      { id: 'sql-3', title: 'Table Joins', durationMin: 15, description: 'Combine fields from multiple related tables using INNER, LEFT, and RIGHT joins.' },
      { id: 'sql-4', title: 'Subqueries & CTEs', durationMin: 15, description: 'Author complex nested queries and reuse intermediate expressions.' }
    ],
    exercises: [
      {
        id: 'sql-q1',
        type: 'code-output',
        prompt: 'Which query correctly counts users grouped by country, showing only countries with more than 5 users?',
        codeBlock: `SELECT country, COUNT(*) as c\\nFROM users\\n[missing clause]\\nORDER BY c DESC;`,
        options: [
          'WHERE COUNT(*) > 5 GROUP BY country',
          'GROUP BY country HAVING COUNT(*) > 5',
          'GROUP BY country WHERE COUNT(*) > 5',
          'HAVING COUNT(*) > 5 GROUP BY country'
        ],
        correctAnswer: 'GROUP BY country HAVING COUNT(*) > 5',
        hint: 'First group using GROUP BY, then filter aggregated rows using HAVING.'
      }
    ]
  },
  {
    id: 'spanish',
    name: 'Spanish',
    type: 'spoken',
    icon: 'Globe',
    themeColor: '--clr-spanish',
    gradient: 'linear-gradient(135deg, #ff0000 0%, #ffcc00 100%)',
    description: 'Master conversational Spanish, from basic greetings to complex tenses spoken by over 500 million people.',
    difficulty: 'Beginner',
    lessons: [
      { id: 'es-1', title: 'Basic Greetings', durationMin: 8, description: 'Learn standard greetings, introducing yourself, and polite expressions.' }
    ],
    exercises: [
      {
        id: 'es-q1',
        type: 'multiple-choice',
        prompt: 'Translate to Spanish: "Where is the library?"',
        options: [
          '¿Cómo está la biblioteca?',
          '¿Dónde está la biblioteca?',
          '¿Cuándo está la biblioteca?',
          '¿Qué es la biblioteca?'
        ],
        correctAnswer: '¿Dónde está la biblioteca?',
        hint: '"Where" translates to "¿Dónde?" and libraries use "estar" because it is a physical location.'
      }
    ]
  },
  {
    id: 'japanese',
    name: 'Japanese',
    type: 'spoken',
    icon: 'MessageSquare',
    themeColor: '--clr-japanese',
    gradient: 'linear-gradient(135deg, #bc002d 0%, #ff69b4 100%)',
    description: 'Learn Hiragana, Katakana, and basic Kanji alongside standard expressions for traveling in Japan.',
    difficulty: 'Intermediate',
    lessons: [
      { id: 'jp-1', title: 'Hiragana Basics', durationMin: 12, description: 'Recognize the 46 primary phonetic characters of Japanese writing.' }
    ],
    exercises: [
      {
        id: 'jp-q1',
        type: 'multiple-choice',
        prompt: 'Which Hiragana character represents the sound "ko"?',
        options: ['こ', 'か', 'き', 'く'],
        correctAnswer: 'こ',
        hint: '"こ" represents "ko", "か" is "ka", "き" is "ki", and "く" is "ku".'
      }
    ]
  },
  {
    id: 'french',
    name: 'French',
    type: 'spoken',
    icon: 'BookOpen',
    themeColor: '--clr-french',
    gradient: 'linear-gradient(135deg, #002395 0%, #ed2939 100%)',
    description: 'Immerse in the language of love. Practice pronunciation, articles, verb conjugations, and culture.',
    difficulty: 'Beginner',
    lessons: [
      { id: 'fr-1', title: 'The Gendered Articles', durationMin: 10, description: 'Identify masculine (le, un) and feminine (la, une) nouns and plural matching.' }
    ],
    exercises: [
      {
        id: 'fr-q1',
        type: 'multiple-choice',
        prompt: 'Which article correctly precedes the feminine word "voiture" (car)?',
        options: ['le', 'un', 'la', 'les'],
        correctAnswer: 'la',
        hint: 'Car ("voiture") is a feminine singular noun, so it takes the article "la" or "une".'
      }
    ]
  }
];

export interface StudentProgress {
  userId: string;
  name: string;
  avatar: string;
  bio?: string;
  streakCount: number;
  streakHistory: string[]; // dates in YYYY-MM-DD
  courseProgress: {
    [courseId: string]: {
      completedLessons: string[]; // lessonIds
      completedExercises: string[]; // exerciseIds
      activeTimeSec: number;
      lastAccessed: string; // ISO date
    };
  };
  basicsCompleted: string[]; // Question IDs from basicsPracticeData
  dsaCompleted: string[]; // Problem IDs from dsaQuestionsData
  dailyLog: {
    [dateStr: string]: {
      activeTimeSec: number;
      exercisesCompleted: number;
      lessonsCompleted: number;
    };
  };
}

export const mockStudents: StudentProgress[] = [
  {
    userId: 'student-1',
    name: 'Mokshagna (You)',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    bio: 'Passionate computer science student learning Python and basic DSA.',
    streakCount: 3,
    streakHistory: ['2026-07-15', '2026-07-16', '2026-07-17'],
    courseProgress: {
      python: {
        completedLessons: ['py-1', 'py-2'],
        completedExercises: ['py-q1'],
        activeTimeSec: 2400,
        lastAccessed: '2026-07-17T10:15:00Z'
      },
      html: {
        completedLessons: ['html-1'],
        completedExercises: ['html-q1'],
        activeTimeSec: 900,
        lastAccessed: '2026-07-16T12:00:00Z'
      }
    },
    basicsCompleted: ['basics-q1', 'basics-q5', 'basics-q12'],
    dsaCompleted: ['dsa-q1'],
    dailyLog: {
      '2026-07-15': { activeTimeSec: 900, exercisesCompleted: 1, lessonsCompleted: 1 },
      '2026-07-16': { activeTimeSec: 1200, exercisesCompleted: 2, lessonsCompleted: 1 },
      '2026-07-17': { activeTimeSec: 1800, exercisesCompleted: 1, lessonsCompleted: 1 }
    }
  },
  {
    userId: 'student-2',
    name: 'Emily Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    streakCount: 12,
    streakHistory: [
      '2026-07-06', '2026-07-07', '2026-07-08', '2026-07-09', '2026-07-10',
      '2026-07-11', '2026-07-12', '2026-07-13', '2026-07-14', '2026-07-15',
      '2026-07-16', '2026-07-17'
    ],
    courseProgress: {
      javascript: {
        completedLessons: ['js-1', 'js-2'],
        completedExercises: ['js-q1'],
        activeTimeSec: 3600,
        lastAccessed: '2026-07-17T09:30:00Z'
      },
      java: {
        completedLessons: ['java-1', 'java-2'],
        completedExercises: ['java-q1'],
        activeTimeSec: 4800,
        lastAccessed: '2026-07-16T18:45:00Z'
      }
    },
    basicsCompleted: ['basics-q1', 'basics-q2', 'basics-q3', 'basics-q4', 'basics-q5', 'basics-q6', 'basics-q7', 'basics-q8'],
    dsaCompleted: ['dsa-q1', 'dsa-q2'],
    dailyLog: {
      '2026-07-15': { activeTimeSec: 1500, exercisesCompleted: 2, lessonsCompleted: 1 },
      '2026-07-16': { activeTimeSec: 1800, exercisesCompleted: 3, lessonsCompleted: 2 },
      '2026-07-17': { activeTimeSec: 2100, exercisesCompleted: 1, lessonsCompleted: 1 }
    }
  },
  {
    userId: 'student-3',
    name: 'David Miller',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    streakCount: 0,
    streakHistory: ['2026-07-10', '2026-07-11'],
    courseProgress: {
      c: {
        completedLessons: ['c-1'],
        completedExercises: ['c-q1'],
        activeTimeSec: 1200,
        lastAccessed: '2026-07-11T14:10:00Z'
      }
    },
    basicsCompleted: ['basics-q1'],
    dsaCompleted: [],
    dailyLog: {
      '2026-07-10': { activeTimeSec: 600, exercisesCompleted: 1, lessonsCompleted: 1 },
      '2026-07-11': { activeTimeSec: 600, exercisesCompleted: 0, lessonsCompleted: 0 }
    }
  }
];
