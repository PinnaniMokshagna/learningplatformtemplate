export interface DSATemplate {
  boilerplate: string;
  solution: string;
}

export interface DSAQuestion {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: 'Arrays & Hashing' | 'Stacks' | 'Linked Lists' | 'Binary Trees' | 'Dynamic Programming' | 'Searching';
  description: string;
  inputExample: string;
  outputExample: string;
  constraints: string[];
  templates: {
    [lang: string]: DSATemplate;
  };
  testCases: {
    input: string;
    expected: string;
  }[];
}

export const dsaQuestionsData: DSAQuestion[] = [
  {
    id: 'dsa-q1',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\nYou can return the answer in any order.',
    inputExample: 'nums = [2, 7, 11, 15], target = 9',
    outputExample: '[0, 1]',
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    templates: {
      python: {
        boilerplate: `def twoSum(nums: list[int], target: int) -> list[int]:\n    # Write your Python code here\n    pass`,
        solution: `def twoSum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []`
      },
      javascript: {
        boilerplate: `function twoSum(nums, target) {\n    // Write your JavaScript code here\n    \n}`,
        solution: `function twoSum(nums, target) {\n    const seen = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (seen.has(diff)) {\n            return [seen.get(diff), i];\n        }\n        seen.set(nums[i], i);\n    }\n    return [];\n}`
      },
      java: {
        boilerplate: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your Java code here\n        return new int[0];\n    }\n}`,
        solution: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (seen.containsKey(diff)) {\n                return new int[] { seen.get(diff), i };\n            }\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      },
      cpp: {
        boilerplate: `#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        // Write your C++ code here\n        return {};\n    }\n};`,
        solution: `#include <vector>\n#include <unordered_map>\n\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); i++) {\n            int diff = target - nums[i];\n            if (seen.find(diff) != seen.end()) {\n                return { seen[diff], i };\n            }\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`
      }
    },
    testCases: [
      { input: 'nums = [2,7,11,15], target = 9', expected: '[0,1]' },
      { input: 'nums = [3,2,4], target = 6', expected: '[1,2]' }
    ]
  },
  {
    id: 'dsa-q2',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    category: 'Stacks',
    description: 'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
    inputExample: 's = "()[]{}"',
    outputExample: 'true',
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only: "()[]{}"'
    ],
    templates: {
      python: {
        boilerplate: `def isValid(s: str) -> bool:\n    # Write your Python code here\n    pass`,
        solution: `def isValid(s: str) -> bool:\n    stack = []\n    mapping = {")": "(", "}": "{", "]": "["}\n    for char in s:\n        if char in mapping:\n            top = stack.pop() if stack else "#"\n            if mapping[char] != top:\n                return False\n        else:\n            stack.append(char)\n    return not stack`
      },
      javascript: {
        boilerplate: `function isValid(s) {\n    // Write your JavaScript code here\n    \n}`,
        solution: `function isValid(s) {\n    const stack = [];\n    const mapping = { ")": "(", "}": "{", "]": "[" };\n    for (let char of s) {\n        if (mapping[char]) {\n            const top = stack.length ? stack.pop() : "#";\n            if (top !== mapping[char]) return false;\n        } else {\n            stack.push(char);\n        }\n    }\n    return stack.length === 0;\n}`
      }
    },
    testCases: [
      { input: 's = "()"', expected: 'true' },
      { input: 's = "([)]"', expected: 'false' }
    ]
  },
  {
    id: 'dsa-q3',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    category: 'Linked Lists',
    description: 'Given the head of a singly linked list, reverse the list, and return its reversed node representation.\nFor this mock compiler practice, you can write the logic of reversing pointers on nodes of type `ListNode { val: int, next: ListNode }`.',
    inputExample: 'head = [1, 2, 3, 4, 5]',
    outputExample: '[5, 4, 3, 2, 1]',
    constraints: [
      'The number of nodes in the list is in the range [0, 5000].',
      '-5000 <= Node.val <= 5000'
    ],
    templates: {
      python: {
        boilerplate: `# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\ndef reverseList(head: ListNode) -> ListNode:\n    # Write pointer replacement logic\n    pass`,
        solution: `def reverseList(head: ListNode) -> ListNode:\n    prev = None\n    curr = head\n    while curr:\n        next_temp = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_temp\n    return prev`
      },
      javascript: {
        boilerplate: `/*\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\nfunction reverseList(head) {\n    // Reverse the pointers\n    \n}`,
        solution: `function reverseList(head) {\n    let prev = null;\n    let curr = head;\n    while (curr !== null) {\n        let nextTemp = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}`
      }
    },
    testCases: [
      { input: 'head = [1,2]', expected: '[2,1]' },
      { input: 'head = []', expected: '[]' }
    ]
  },
  {
    id: 'dsa-q4',
    title: 'Binary Search',
    difficulty: 'Easy',
    category: 'Searching',
    description: 'Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1`.\nYou must write an algorithm with `O(log n)` runtime complexity.',
    inputExample: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
    outputExample: '4',
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All the integers in nums are unique.',
      'nums is sorted in ascending order.'
    ],
    templates: {
      python: {
        boilerplate: `def search(nums: list[int], target: int) -> int:\n    # Write binary search O(log n)\n    pass`,
        solution: `def search(nums: list[int], target: int) -> int:\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1`
      },
      javascript: {
        boilerplate: `function search(nums, target) {\n    // Write binary search\n    \n}`,
        solution: `function search(nums, target) {\n    let left = 0;\n    let right = nums.length - 1;\n    while (left <= right) {\n        let mid = Math.floor((left + right) / 2);\n        if (nums[mid] === target) {\n            return mid;\n        } else if (nums[mid] < target) {\n            left = mid + 1;\n        } else {\n            right = mid - 1;\n        }\n    }\n    return -1;\n}`
      }
    },
    testCases: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', expected: '4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', expected: '-1' }
    ]
  },
  {
    id: 'dsa-q5',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    description: 'You are climbing a staircase. It takes `n` steps to reach the top.\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    inputExample: 'n = 3',
    outputExample: '3 (Ways: [1,1,1], [1,2], [2,1])',
    constraints: [
      '1 <= n <= 45'
    ],
    templates: {
      python: {
        boilerplate: `def climbStairs(n: int) -> int:\n    # Calculate distinct ways\n    pass`,
        solution: `def climbStairs(n: int) -> int:\n    if n <= 2:\n        return n\n    one, two = 2, 1\n    for i in range(3, n + 1):\n        temp = one + two\n        two = one\n        one = temp\n    return one`
      },
      javascript: {
        boilerplate: `function climbStairs(n) {\n    // Write solution\n    \n}`,
        solution: `function climbStairs(n) {\n    if (n <= 2) return n;\n    let one = 2;\n    let two = 1;\n    for (let i = 3; i <= n; i++) {\n        let temp = one + two;\n        two = one;\n        one = temp;\n    }\n    return one;\n}`
      }
    },
    testCases: [
      { input: 'n = 2', expected: '2' },
      { input: 'n = 4', expected: '5' }
    ]
  }
];
