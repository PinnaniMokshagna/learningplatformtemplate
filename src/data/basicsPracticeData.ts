export interface LanguageTranslation {
  prompt: string;
  codeBlock?: string;
  options: string[];
  correctAnswer: string;
  hint: string;
}

export interface BasicQuestion {
  id: string;
  category: 'Variables' | 'Operators' | 'Branching' | 'Loops' | 'Arrays' | 'Functions';
  title: string;
  translations: {
    [lang: string]: LanguageTranslation;
  };
}

// Support languages: python, java, c, cpp, javascript
const languages = ['python', 'java', 'c', 'cpp', 'javascript'];

// Let's create a core set of questions and programmatically expand to exactly 60 questions (10 per category)
const categories: BasicQuestion['category'][] = ['Variables', 'Operators', 'Branching', 'Loops', 'Arrays', 'Functions'];

const rawQuestions: BasicQuestion[] = [];

// Helper to generate a question structure
const makeQuestion = (
  id: string,
  category: BasicQuestion['category'],
  title: string,
  generators: {
    [lang: string]: (num: number) => LanguageTranslation;
  }
): BasicQuestion => {
  const translations: { [lang: string]: LanguageTranslation } = {};
  const seedNum = parseInt(id.replace(/\D/g, '')) || 5;

  languages.forEach((lang) => {
    if (generators[lang]) {
      translations[lang] = generators[lang](seedNum);
    } else {
      // Default fallback
      translations[lang] = {
        prompt: `Question about ${title} in ${lang}.`,
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 'Option A',
        hint: `Hint for ${title}.`
      };
    }
  });

  return { id, category, title, translations };
};

// Populate the list with 60 questions (10 per category)
for (let catIdx = 0; catIdx < categories.length; catIdx++) {
  const category = categories[catIdx];
  
  for (let qIdx = 1; qIdx <= 10; qIdx++) {
    const qNum = catIdx * 10 + qIdx;
    const id = `basics-q${qNum}`;
    const title = `${category} Practice #${qIdx}`;

    // Define generator functions based on the category
    const generators: { [lang: string]: (num: number) => LanguageTranslation } = {};

    if (category === 'Variables') {
      generators['python'] = (n) => ({
        prompt: `How do you declare a variable named 'x' with the value ${n * 5} in Python?`,
        options: [`var x = ${n * 5}`, `x = ${n * 5}`, `int x = ${n * 5}`, `declare x = ${n * 5}`],
        correctAnswer: `x = ${n * 5}`,
        hint: 'Python variables do not require type declarations or var/let keywords.'
      });
      generators['java'] = (n) => ({
        prompt: `What is the correct syntax to declare an integer variable named 'x' with the value ${n * 5} in Java?`,
        options: [`int x = ${n * 5};`, `x = ${n * 5};`, `Integer x : ${n * 5};`, `var x = ${n * 5};`],
        correctAnswer: `int x = ${n * 5};`,
        hint: 'Java is strongly typed. Use the int primitive and end the line with a semicolon.'
      });
      generators['c'] = (n) => ({
        prompt: `How do you declare a float variable 'val' with value ${n}.5 in C?`,
        options: [`float val = ${n}.5;`, `val = ${n}.5f;`, `double float val = ${n}.5;`, `real val = ${n}.5;`],
        correctAnswer: `float val = ${n}.5;`,
        hint: 'Use the float keyword, declare the name, assign the decimal, and add a semicolon.'
      });
      generators['cpp'] = (n) => ({
        prompt: `How do you declare a constant integer 'LIMIT' with value ${n * 10} in C++?`,
        options: [`const int LIMIT = ${n * 10};`, `constant int LIMIT = ${n * 10};`, `define LIMIT ${n * 10}`, `int const LIMIT : ${n * 10};`],
        correctAnswer: `const int LIMIT = ${n * 10};`,
        hint: 'In C++, constants are declared using the const keyword before the type.'
      });
      generators['javascript'] = () => ({
        prompt: `Which keyword is best practice for declaring a variable 'y' that CANNOT be reassigned in JavaScript?`,
        options: ['let y = 10;', 'var y = 10;', 'const y = 10;', 'static y = 10;'],
        correctAnswer: 'const y = 10;',
        hint: 'const declares a block-scoped constant reference that cannot be reassigned.'
      });
    } 
    else if (category === 'Operators') {
      const valA = qIdx + 2;
      const valB = qIdx;
      generators['python'] = () => ({
        prompt: `What is the value of result in Python?`,
        codeBlock: `a = ${valA}\nb = ${valB}\nresult = a % b`,
        options: [`${valA % valB}`, `${Math.floor(valA / valB)}`, `${valA * valB}`, `${valA + valB}`],
        correctAnswer: `${valA % valB}`,
        hint: 'The % symbol represents the modulo operator, which returns the remainder of division.'
      });
      generators['java'] = () => ({
        prompt: `What is the result of this division expression in Java?`,
        codeBlock: `int a = ${valA};\nint b = ${valB};\ndouble result = a / b;\nSystem.out.println(result);`,
        options: [`${(valA / valB).toFixed(1)}`, `${Math.floor(valA / valB).toFixed(1)}`, `${(valA % valB).toFixed(1)}`, '0.0'],
        correctAnswer: `${Math.floor(valA / valB).toFixed(1)}`,
        hint: 'Integer division in Java discards decimals. Dividing two ints yields an int, which is then cast to double.'
      });
      generators['c'] = () => ({
        prompt: `What is the output of the bitwise AND operator in C?`,
        codeBlock: `int a = 5; // 0101 in binary\nint b = 3; // 0011 in binary\nprintf("%d", a & b);`,
        options: ['1', '2', '3', '7'],
        correctAnswer: '1',
        hint: '0101 AND 0011 results in 0001 (which is 1 in decimal).'
      });
      generators['cpp'] = () => ({
        prompt: `What is the value of count after running this C++ statement?`,
        codeBlock: `int count = 5;\nint result = count++;`,
        options: ['count = 5, result = 5', 'count = 6, result = 5', 'count = 6, result = 6', 'count = 5, result = 6'],
        correctAnswer: 'count = 6, result = 5',
        hint: 'Post-increment (count++) increments count but evaluates to the original value first.'
      });
      generators['javascript'] = () => ({
        prompt: `What is the result of the following comparison in JavaScript?`,
        codeBlock: `const res = (5 == "5") && (5 === "5");\nconsole.log(res);`,
        options: ['true', 'false', 'undefined', 'TypeError'],
        correctAnswer: 'false',
        hint: '== performs coercion (true), but === checks type strictly (false). true && false is false.'
      });
    }
    else if (category === 'Branching') {
      generators['python'] = (n) => ({
        prompt: `What is printed by this Python script?`,
        codeBlock: `score = ${n * 10}\nif score >= 80:\n    print("A")\nelif score >= 50:\n    print("B")\nelse:\n    print("C")`,
        options: ['A', 'B', 'C', 'IndentationError'],
        correctAnswer: n * 10 >= 80 ? 'A' : (n * 10 >= 50 ? 'B' : 'C'),
        hint: 'Python evaluates conditions top-down. The first matching block is executed.'
      });
      generators['java'] = (n) => ({
        prompt: `What does this Java branching logic print?`,
        codeBlock: `int val = ${n * 3};\nif (val % 2 == 0) {\n    System.out.print("Even");\n} else {\n    System.out.print("Odd");\n}`,
        options: ['Even', 'Odd', 'NullPointerException', 'No Output'],
        correctAnswer: (n * 3) % 2 === 0 ? 'Even' : 'Odd',
        hint: 'If the remainder of division by 2 is 0, it is even. Otherwise, it is odd.'
      });
      generators['c'] = () => ({
        prompt: `What is the correct syntax for a switch case selector in C?`,
        options: [
          'switch(x) { case 1: ... }',
          'switch x { case 1: ... }',
          'switch(x) [ case 1: ... ]',
          'choose(x) { case 1: ... }'
        ],
        correctAnswer: 'switch(x) { case 1: ... }',
        hint: 'The switch condition is wrapped in parentheses, and case contents go inside braces.'
      });
      generators['cpp'] = () => ({
        prompt: `In C++, which structure is equivalent to a short-hand if-else assignment?`,
        options: ['Ternary operator (condition ? expr1 : expr2)', 'Switch selector', 'Bitwise shift', 'Inline functions'],
        correctAnswer: 'Ternary operator (condition ? expr1 : expr2)',
        hint: 'The ternary operator takes a condition and evaluates to expr1 if true, else expr2.'
      });
      generators['javascript'] = () => ({
        prompt: `What is the output of this nullish coalescing operator in JavaScript?`,
        codeBlock: `const name = null;\nconst user = name ?? "Guest";\nconsole.log(user);`,
        options: ['null', 'Guest', 'undefined', 'TypeError'],
        correctAnswer: 'Guest',
        hint: 'The ?? operator returns the right-hand operand when the left-hand is null or undefined.'
      });
    }
    else if (category === 'Loops') {
      generators['python'] = (n) => ({
        prompt: `What is the value of total in Python after loop termination?`,
        codeBlock: `total = 0\nfor i in range(1, ${n + 1}):\n    total += i\nprint(total)`,
        options: [
          `${(n * (n + 1)) / 2}`,
          `${((n - 1) * n) / 2}`,
          `${n}`,
          `${n * 2}`
        ],
        correctAnswer: `${(n * (n + 1)) / 2}`,
        hint: 'range(1, k) generates values from 1 up to k-1 (inclusive).'
      });
      generators['java'] = (n) => ({
        prompt: `How many times does this while loop execute in Java?`,
        codeBlock: `int count = 0;\nwhile (count < ${n}) {\n    count += 2;\n}`,
        options: [`${Math.ceil(n / 2)}`, `${n}`, `${n * 2}`, `${Math.floor(n / 2) + 1}`],
        correctAnswer: `${Math.ceil(n / 2)}`,
        hint: 'At each loop cycle, count increases by 2. Loop stops when count is no longer less than the limit.'
      });
      generators['c'] = () => ({
        prompt: `What statement terminates a loop immediately in C?`,
        options: ['continue;', 'exit(0);', 'break;', 'return;'],
        correctAnswer: 'break;',
        hint: 'break exits the innermost enclosing loop block immediately.'
      });
      generators['cpp'] = () => ({
        prompt: `What does the continue statement do in C++?`,
        options: [
          'Exits the loop completely',
          'Skips the rest of the current iteration and goes to the next loop cycle',
          'Exits the current function',
          'Pauses execution of the thread'
        ],
        correctAnswer: 'Skips the rest of the current iteration and goes to the next loop cycle',
        hint: 'continue moves the control flow directly to the loop condition/update check.'
      });
      generators['javascript'] = () => ({
        prompt: `How do you write a standard for...of loop in JavaScript to iterate over an array?`,
        options: [
          'for (let item of array) { ... }',
          'for (let item in array) { ... }',
          'for (item : array) { ... }',
          'array.forEach(item => { ... })'
        ],
        correctAnswer: 'for (let item of array) { ... }',
        hint: 'for...of iterates over iterable values like arrays. for...in iterates over object keys/indexes.'
      });
    }
    else if (category === 'Arrays') {
      generators['python'] = () => ({
        prompt: `Which Python list method adds an element to the end of a list?`,
        options: ['append()', 'insert()', 'add()', 'push()'],
        correctAnswer: 'append()',
        hint: 'append() takes a single element and adds it to the end of the active list list.'
      });
      generators['java'] = () => ({
        prompt: `How do you retrieve the length of a static array named 'arr' in Java?`,
        options: ['arr.length()', 'arr.length', 'arr.size()', 'arr.getSize()'],
        correctAnswer: 'arr.length',
        hint: 'Static arrays use the read-only .length field, while Lists/ArrayLists use the .size() method.'
      });
      generators['c'] = () => ({
        prompt: `What is the index of the first element in a C array?`,
        options: ['1', '0', '-1', 'Any integer'],
        correctAnswer: '0',
        hint: 'C uses zero-based indexing. The first element is always at offset 0.'
      });
      generators['cpp'] = () => ({
        prompt: `Which std::vector method in C++ adds an element to the back of the vector?`,
        options: ['push_back()', 'append()', 'insert()', 'add()'],
        correctAnswer: 'push_back()',
        hint: 'push_back() appends elements to the dynamic sequence vector container.'
      });
      generators['javascript'] = () => ({
        prompt: `Which Javascript array method creates a new array by filtering out elements that fail a test?`,
        options: ['map()', 'filter()', 'reduce()', 'slice()'],
        correctAnswer: 'filter()',
        hint: 'filter() returns a subset array based on truthy evaluation of the callback.'
      });
    }
    else if (category === 'Functions') {
      generators['python'] = () => ({
        prompt: `How do you define a function that returns a value in Python?`,
        codeBlock: `def add_nums(a, b):\n    return a + b`,
        options: [
          'def add_nums(a, b): return a + b',
          'function add_nums(a, b) { return a + b }',
          'def add_nums(a, b) { return a + b; }',
          'add_nums(a, b) -> a + b'
        ],
        correctAnswer: 'def add_nums(a, b): return a + b',
        hint: 'Use the def keyword, name the arguments in parentheses, add a colon, and indent the code block.'
      });
      generators['java'] = () => ({
        prompt: `What return type is used for a Java method that does NOT return a value?`,
        options: ['null', 'void', 'empty', 'static'],
        correctAnswer: 'void',
        hint: 'void specifies that a method completes execution without yielding any result object.'
      });
      generators['c'] = () => ({
        prompt: `What does a function prototype do in C?`,
        options: [
          'Executes the function',
          'Declares the function name, arguments, and return type before it is defined',
          'Allocates memory for variables',
          'Includes system header files'
        ],
        correctAnswer: 'Declares the function name, arguments, and return type before it is defined',
        hint: 'Prototypes allow the C compiler to verify function calls before compiling their actual code blocks.'
      });
      generators['cpp'] = () => ({
        prompt: `In C++, what does it mean to overload a function?`,
        options: [
          'Creating functions with the same name but different argument counts or types',
          'Calling a function inside a loop too many times',
          'Defining a function inside a class namespace',
          'Creating templates'
        ],
        correctAnswer: 'Creating functions with the same name but different argument counts or types',
        hint: 'Function overloading allows multiple functions to share a name if their signatures (parameters) differ.'
      });
      generators['javascript'] = () => ({
        prompt: `How do you write a modern ES6 arrow function in JavaScript?`,
        options: [
          'const add = (a, b) => a + b;',
          'const add = function(a, b) => a + b;',
          'const add => (a, b) { return a + b; }',
          'function add(a, b) => a + b;'
        ],
        correctAnswer: 'const add = (a, b) => a + b;',
        hint: 'Arrow functions use assignment const, arguments, the arrow symbol =>, and an optional body.'
      });
    }

    rawQuestions.push(makeQuestion(id, category, title, generators));
  }
}

export const basicsPracticeData: BasicQuestion[] = rawQuestions;
