// Part 2: 25 Additional Curated DSA Problems for CodeArena (Brings total to 50)
// All languages use lowercase ('javascript', 'c++', 'java') matching problem.js & userSubmission.js

const problems = [
  {
    "title": "Majority Element",
    "description": "Given an array nums of size n, return the majority element. The majority element is the element that appears more than floor(n / 2) times. You may assume that the majority element always exists in the array.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers",
    "difficulty": "easy",
    "tags": "array",
    "visibleTestCases": [
      {
        "input": "3\n3 2 3",
        "output": "3",
        "explanation": "3 appears 2 times (> 3/2)."
      },
      {
        "input": "7\n2 2 1 1 1 2 2",
        "output": "2",
        "explanation": "2 appears 4 times (> 7/2)."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n9",
        "output": "9"
      },
      {
        "input": "5\n6 5 5 6 5",
        "output": "5"
      },
      {
        "input": "5\n-1 -1 2 -1 3",
        "output": "-1"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function majorityElement(nums) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst nums = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(majorityElement(nums));",
        "explanation": "Use Boyer-Moore Voting Algorithm in O(n) time and O(1) space."
      },
      {
        "language": "c++",
        "starterCode": "int majorityElement(vector<int>& nums) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << majorityElement(nums);\n    return 0;\n}",
        "explanation": "Boyer-Moore voting cancels out non-majority pairs."
      },
      {
        "language": "java",
        "starterCode": "public static int majorityElement(int[] nums) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(majorityElement(nums));\n    }\n}",
        "explanation": "Track candidate and count in a single linear pass."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function majorityElement(nums) {\n    let cand = 0, count = 0;\n    for (const x of nums) {\n        if (count === 0) cand = x;\n        count += (x === cand) ? 1 : -1;\n    }\n    return cand;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int majorityElement(vector<int>& nums) {\n    int cand = 0, count = 0;\n    for (int x : nums) {\n        if (count == 0) cand = x;\n        count += (x == cand) ? 1 : -1;\n    }\n    return cand;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int majorityElement(int[] nums) {\n    int cand = 0, count = 0;\n    for (int x : nums) {\n        if (count == 0) cand = x;\n        count += (x == cand) ? 1 : -1;\n    }\n    return cand;\n}"
      }
    ]
  },
  {
    "title": "Missing Number",
    "description": "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers",
    "difficulty": "easy",
    "tags": "array",
    "visibleTestCases": [
      {
        "input": "3\n3 0 1",
        "output": "2",
        "explanation": "Range is [0, 3]; 2 is missing."
      },
      {
        "input": "2\n0 1",
        "output": "2",
        "explanation": "Range is [0, 2]; 2 is missing."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "9\n9 6 4 2 3 5 7 0 1",
        "output": "8"
      },
      {
        "input": "1\n0",
        "output": "1"
      },
      {
        "input": "1\n1",
        "output": "0"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function missingNumber(nums) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst nums = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(missingNumber(nums));",
        "explanation": "Use Gauss sum formula n*(n+1)/2 minus array sum, or XOR."
      },
      {
        "language": "c++",
        "starterCode": "int missingNumber(vector<int>& nums) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << missingNumber(nums);\n    return 0;\n}",
        "explanation": "XOR all indices 0..n with all array elements in O(n) time."
      },
      {
        "language": "java",
        "starterCode": "public static int missingNumber(int[] nums) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(missingNumber(nums));\n    }\n}",
        "explanation": "XOR avoids integer overflow and runs in O(1) space."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function missingNumber(nums) {\n    let xor = nums.length;\n    for (let i = 0; i < nums.length; i++) xor ^= i ^ nums[i];\n    return xor;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int missingNumber(vector<int>& nums) {\n    int xr = nums.size();\n    for (int i = 0; i < (int)nums.size(); i++) xr ^= i ^ nums[i];\n    return xr;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int missingNumber(int[] nums) {\n    int xr = nums.length;\n    for (int i = 0; i < nums.length; i++) xr ^= i ^ nums[i];\n    return xr;\n}"
      }
    ]
  },
  {
    "title": "Find Minimum in Rotated Sorted Array",
    "description": "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the sorted rotated array nums of unique elements, return the minimum element in O(log n) time.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers",
    "difficulty": "medium",
    "tags": "array",
    "visibleTestCases": [
      {
        "input": "5\n3 4 5 1 2",
        "output": "1",
        "explanation": "Original array [1,2,3,4,5] rotated 3 times; min is 1."
      },
      {
        "input": "7\n4 5 6 7 0 1 2",
        "output": "0",
        "explanation": "Minimum element is 0."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4\n11 13 15 17",
        "output": "11"
      },
      {
        "input": "1\n5",
        "output": "5"
      },
      {
        "input": "2\n2 1",
        "output": "1"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function findMin(nums) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst nums = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(findMin(nums));",
        "explanation": "Binary search comparing nums[mid] with nums[right]."
      },
      {
        "language": "c++",
        "starterCode": "int findMin(vector<int>& nums) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << findMin(nums);\n    return 0;\n}",
        "explanation": "If nums[mid] > nums[r], the pivot is in the right half."
      },
      {
        "language": "java",
        "starterCode": "public static int findMin(int[] nums) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(findMin(nums));\n    }\n}",
        "explanation": "Binary search converges to the minimum element in O(log n) time."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function findMin(nums) {\n    let l = 0, r = nums.length - 1;\n    while (l < r) {\n        const mid = (l + r) >> 1;\n        if (nums[mid] > nums[r]) l = mid + 1;\n        else r = mid;\n    }\n    return nums[l];\n}"
      },
      {
        "language": "c++",
        "completeCode": "int findMin(vector<int>& nums) {\n    int l = 0, r = (int)nums.size() - 1;\n    while (l < r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] > nums[r]) l = mid + 1;\n        else r = mid;\n    }\n    return nums[l];\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int findMin(int[] nums) {\n    int l = 0, r = nums.length - 1;\n    while (l < r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] > nums[r]) l = mid + 1;\n        else r = mid;\n    }\n    return nums[l];\n}"
      }
    ]
  },
  {
    "title": "Search in Rotated Sorted Array",
    "description": "Given a rotated sorted array nums of distinct integers and an integer target, return the index of target if it is in nums, or -1 if it is not in nums. Must run in O(log n) time.\n\nInput Format:\n- First line: n and target\n- Second line: n space-separated integers",
    "difficulty": "medium",
    "tags": "array",
    "visibleTestCases": [
      {
        "input": "7 0\n4 5 6 7 0 1 2",
        "output": "4",
        "explanation": "Target 0 is at index 4."
      },
      {
        "input": "7 3\n4 5 6 7 0 1 2",
        "output": "-1",
        "explanation": "Target 3 is not in the array."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1 0\n1",
        "output": "-1"
      },
      {
        "input": "1 1\n1",
        "output": "0"
      },
      {
        "input": "5 5\n3 4 5 1 2",
        "output": "2"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function search(nums, target) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0], target = data[1];\nconst nums = data.slice(2, 2 + n);\n\n{{USER_CODE}}\n\nconsole.log(search(nums, target));",
        "explanation": "At each binary search step, at least one half is strictly sorted."
      },
      {
        "language": "c++",
        "starterCode": "int search(vector<int>& nums, int target) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n, target; cin >> n >> target;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << search(nums, target);\n    return 0;\n}",
        "explanation": "Check which half is sorted and narrow the search range accordingly."
      },
      {
        "language": "java",
        "starterCode": "public static int search(int[] nums, int target) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), target = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(search(nums, target));\n    }\n}",
        "explanation": "Modified binary search in O(log n) time."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function search(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const mid = (l + r) >> 1;\n        if (nums[mid] === target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (target >= nums[l] && target < nums[mid]) r = mid - 1;\n            else l = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[r]) l = mid + 1;\n            else r = mid - 1;\n        }\n    }\n    return -1;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int search(vector<int>& nums, int target) {\n    int l = 0, r = (int)nums.size() - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (target >= nums[l] && target < nums[mid]) r = mid - 1;\n            else l = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[r]) l = mid + 1;\n            else r = mid - 1;\n        }\n    }\n    return -1;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int search(int[] nums, int target) {\n    int l = 0, r = nums.length - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (target >= nums[l] && target < nums[mid]) r = mid - 1;\n            else l = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[r]) l = mid + 1;\n            else r = mid - 1;\n        }\n    }\n    return -1;\n}"
      }
    ]
  },
  {
    "title": "Subarray Sum Equals K",
    "description": "Given an array of integers nums and an integer k, return the total number of contiguous subarrays whose sum equals to k.\n\nInput Format:\n- First line: n and k\n- Second line: n space-separated integers",
    "difficulty": "medium",
    "tags": "array",
    "visibleTestCases": [
      {
        "input": "3 2\n1 1 1",
        "output": "2",
        "explanation": "Subarrays [1,1] at indices (0,1) and (1,2) sum to 2."
      },
      {
        "input": "3 3\n1 2 3",
        "output": "2",
        "explanation": "Subarrays [1,2] and [3] sum to 3."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4 0\n1 -1 1 -1",
        "output": "4"
      },
      {
        "input": "1 5\n5",
        "output": "1"
      },
      {
        "input": "5 0\n0 0 0 0 0",
        "output": "15"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function subarraySum(nums, k) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0], k = data[1];\nconst nums = data.slice(2, 2 + n);\n\n{{USER_CODE}}\n\nconsole.log(subarraySum(nums, k));",
        "explanation": "Store prefix sum frequencies in a HashMap to count (prefixSum - k) in O(n)."
      },
      {
        "language": "c++",
        "starterCode": "int subarraySum(vector<int>& nums, int k) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <unordered_map>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n, k; cin >> n >> k;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << subarraySum(nums, k);\n    return 0;\n}",
        "explanation": "Prefix sum + unordered_map handles negative numbers cleanly in O(n)."
      },
      {
        "language": "java",
        "starterCode": "public static int subarraySum(int[] nums, int k) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), k = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(subarraySum(nums, k));\n    }\n}",
        "explanation": "Initialize map with {0: 1} to account for subarrays starting at index 0."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function subarraySum(nums, k) {\n    const map = new Map([[0, 1]]);\n    let sum = 0, count = 0;\n    for (const x of nums) {\n        sum += x;\n        if (map.has(sum - k)) count += map.get(sum - k);\n        map.set(sum, (map.get(sum) || 0) + 1);\n    }\n    return count;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int subarraySum(vector<int>& nums, int k) {\n    unordered_map<int, int> mp;\n    mp[0] = 1;\n    int sum = 0, count = 0;\n    for (int x : nums) {\n        sum += x;\n        if (mp.count(sum - k)) count += mp[sum - k];\n        mp[sum]++;\n    }\n    return count;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int subarraySum(int[] nums, int k) {\n    Map<Integer, Integer> map = new HashMap<>();\n    map.put(0, 1);\n    int sum = 0, count = 0;\n    for (int x : nums) {\n        sum += x;\n        count += map.getOrDefault(sum - k, 0);\n        map.put(sum, map.getOrDefault(sum, 0) + 1);\n    }\n    return count;\n}"
      }
    ]
  },
  {
    "title": "Longest Consecutive Sequence",
    "description": "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers",
    "difficulty": "medium",
    "tags": "array",
    "visibleTestCases": [
      {
        "input": "6\n100 4 200 1 3 2",
        "output": "4",
        "explanation": "Longest consecutive sequence is [1, 2, 3, 4], length 4."
      },
      {
        "input": "10\n0 3 7 2 5 8 4 6 0 1",
        "output": "9",
        "explanation": "Sequence [0..8] has length 9."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n10",
        "output": "1"
      },
      {
        "input": "4\n1 2 0 1",
        "output": "3"
      },
      {
        "input": "5\n10 20 30 40 50",
        "output": "1"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function longestConsecutive(nums) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst nums = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(longestConsecutive(nums));",
        "explanation": "Put all numbers in a Set and only start counting when (num - 1) is not in the Set."
      },
      {
        "language": "c++",
        "starterCode": "int longestConsecutive(vector<int>& nums) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <unordered_set>\n#include <algorithm>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << longestConsecutive(nums);\n    return 0;\n}",
        "explanation": "Each element is visited at most twice, achieving O(n) average time."
      },
      {
        "language": "java",
        "starterCode": "public static int longestConsecutive(int[] nums) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(longestConsecutive(nums));\n    }\n}",
        "explanation": "Use a HashSet to expand streaks only from sequence starts."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function longestConsecutive(nums) {\n    const set = new Set(nums);\n    let best = 0;\n    for (const x of set) {\n        if (!set.has(x - 1)) {\n            let len = 1;\n            while (set.has(x + len)) len++;\n            best = Math.max(best, len);\n        }\n    }\n    return best;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int longestConsecutive(vector<int>& nums) {\n    unordered_set<int> s(nums.begin(), nums.end());\n    int best = 0;\n    for (int x : s) {\n        if (!s.count(x - 1)) {\n            int len = 1;\n            while (s.count(x + len)) len++;\n            best = max(best, len);\n        }\n    }\n    return best;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int longestConsecutive(int[] nums) {\n    Set<Integer> s = new HashSet<>();\n    for (int x : nums) s.add(x);\n    int best = 0;\n    for (int x : s) {\n        if (!s.contains(x - 1)) {\n            int len = 1;\n            while (s.contains(x + len)) len++;\n            best = Math.max(best, len);\n        }\n    }\n    return best;\n}"
      }
    ]
  },
  {
    "title": "First Missing Positive",
    "description": "Given an unsorted integer array nums, return the smallest positive integer that is not present in nums. You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers",
    "difficulty": "hard",
    "tags": "array",
    "visibleTestCases": [
      {
        "input": "3\n1 2 0",
        "output": "3",
        "explanation": "1 and 2 are present, so smallest missing positive is 3."
      },
      {
        "input": "4\n3 4 -1 1",
        "output": "2",
        "explanation": "1 is present, 2 is missing."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "5\n7 8 9 11 12",
        "output": "1"
      },
      {
        "input": "1\n1",
        "output": "2"
      },
      {
        "input": "4\n1 2 3 4",
        "output": "5"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function firstMissingPositive(nums) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst nums = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(firstMissingPositive(nums));",
        "explanation": "Cyclic sort places every value v in [1..n] at index v - 1."
      },
      {
        "language": "c++",
        "starterCode": "int firstMissingPositive(vector<int>& nums) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << firstMissingPositive(nums);\n    return 0;\n}",
        "explanation": "Place each number x in [1, n] at index x - 1, then find the first mismatch."
      },
      {
        "language": "java",
        "starterCode": "public static int firstMissingPositive(int[] nums) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(firstMissingPositive(nums));\n    }\n}",
        "explanation": "In-place index placement runs in O(n) time and O(1) space."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function firstMissingPositive(nums) {\n    const n = nums.length;\n    for (let i = 0; i < n; i++) {\n        while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {\n            const idx = nums[i] - 1;\n            [nums[i], nums[idx]] = [nums[idx], nums[i]];\n        }\n    }\n    for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;\n    return n + 1;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int firstMissingPositive(vector<int>& nums) {\n    int n = nums.size();\n    for (int i = 0; i < n; i++) {\n        while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {\n            swap(nums[i], nums[nums[i] - 1]);\n        }\n    }\n    for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;\n    return n + 1;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int firstMissingPositive(int[] nums) {\n    int n = nums.length;\n    for (int i = 0; i < n; i++) {\n        while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {\n            int idx = nums[i] - 1;\n            int tmp = nums[i]; nums[i] = nums[idx]; nums[idx] = tmp;\n        }\n    }\n    for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;\n    return n + 1;\n}"
      }
    ]
  },
  {
    "title": "Palindrome Linked List",
    "description": "Given the head of a singly linked list, return true if it is a palindrome or false otherwise.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers\n\nOutput Format:\n- true or false",
    "difficulty": "easy",
    "tags": "linkedList",
    "visibleTestCases": [
      {
        "input": "4\n1 2 2 1",
        "output": "true",
        "explanation": "1->2->2->1 reads the same forward and backward."
      },
      {
        "input": "2\n1 2",
        "output": "false",
        "explanation": "1->2 is not a palindrome."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n5",
        "output": "true"
      },
      {
        "input": "5\n1 2 3 2 1",
        "output": "true"
      },
      {
        "input": "4\n1 2 3 1",
        "output": "false"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function isPalindrome(head) {\n    // Return boolean\n}",
        "driverCode": "const fs = require('fs');\nclass ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nlet dummy = new ListNode(0), cur = dummy;\nfor (let i = 0; i < n; i++) { cur.next = new ListNode(data[i + 1]); cur = cur.next; }\n\n{{USER_CODE}}\n\nconsole.log(isPalindrome(dummy.next) ? 'true' : 'false');",
        "explanation": "Find the middle, reverse the second half, and compare both halves."
      },
      {
        "language": "c++",
        "starterCode": "bool isPalindrome(ListNode* head) {\n    // Return bool\n}",
        "driverCode": "#include <iostream>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    ListNode dummy(0); ListNode* cur = &dummy;\n    for (int i = 0; i < n; i++) { int x; cin >> x; cur->next = new ListNode(x); cur = cur->next; }\n    cout << (isPalindrome(dummy.next) ? \"true\" : \"false\");\n    return 0;\n}",
        "explanation": "Reversing the second half achieves O(n) time and O(1) space."
      },
      {
        "language": "java",
        "starterCode": "public static boolean isPalindrome(ListNode head) {\n    // Return boolean\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int i = 0; i < n; i++) { cur.next = new ListNode(sc.nextInt()); cur = cur.next; }\n        System.out.print(isPalindrome(dummy.next) ? \"true\" : \"false\");\n    }\n}",
        "explanation": "Slow/fast pointers locate the midpoint before in-place reversal."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function isPalindrome(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n    let prev = null;\n    while (slow) { const nxt = slow.next; slow.next = prev; prev = slow; slow = nxt; }\n    let p1 = head, p2 = prev;\n    while (p2) {\n        if (p1.val !== p2.val) return false;\n        p1 = p1.next; p2 = p2.next;\n    }\n    return true;\n}"
      },
      {
        "language": "c++",
        "completeCode": "bool isPalindrome(ListNode* head) {\n    ListNode *slow = head, *fast = head;\n    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }\n    ListNode* prev = nullptr;\n    while (slow) { ListNode* nxt = slow->next; slow->next = prev; prev = slow; slow = nxt; }\n    ListNode *p1 = head, *p2 = prev;\n    while (p2) {\n        if (p1->val != p2->val) return false;\n        p1 = p1->next; p2 = p2->next;\n    }\n    return true;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static boolean isPalindrome(ListNode head) {\n    ListNode slow = head, fast = head;\n    while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n    ListNode prev = null;\n    while (slow != null) { ListNode nxt = slow.next; slow.next = prev; prev = slow; slow = nxt; }\n    ListNode p1 = head, p2 = prev;\n    while (p2 != null) {\n        if (p1.val != p2.val) return false;\n        p1 = p1.next; p2 = p2.next;\n    }\n    return true;\n}"
      }
    ]
  },
  {
    "title": "Remove Duplicates from Sorted List",
    "description": "Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.\n\nInput Format:\n- First line: n\n- Second line: n sorted space-separated integers\n\nOutput Format:\n- Space-separated unique values.",
    "difficulty": "easy",
    "tags": "linkedList",
    "visibleTestCases": [
      {
        "input": "3\n1 1 2",
        "output": "1 2",
        "explanation": "Duplicate 1 is removed."
      },
      {
        "input": "5\n1 1 2 3 3",
        "output": "1 2 3",
        "explanation": "Duplicates 1 and 3 are removed."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n7",
        "output": "7"
      },
      {
        "input": "4\n2 2 2 2",
        "output": "2"
      },
      {
        "input": "4\n1 2 3 4",
        "output": "1 2 3 4"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function deleteDuplicates(head) {\n    // Return head\n}",
        "driverCode": "const fs = require('fs');\nclass ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nlet dummy = new ListNode(0), cur = dummy;\nfor (let i = 0; i < n; i++) { cur.next = new ListNode(data[i + 1]); cur = cur.next; }\n\n{{USER_CODE}}\n\nlet head = deleteDuplicates(dummy.next);\nconst out = [];\nwhile (head) { out.push(head.val); head = head.next; }\nconsole.log(out.join(' '));",
        "explanation": "Traverse once and skip next node whenever cur.val === cur.next.val."
      },
      {
        "language": "c++",
        "starterCode": "ListNode* deleteDuplicates(ListNode* head) {\n    // Return head\n}",
        "driverCode": "#include <iostream>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    ListNode dummy(0); ListNode* cur = &dummy;\n    for (int i = 0; i < n; i++) { int x; cin >> x; cur->next = new ListNode(x); cur = cur->next; }\n    ListNode* head = deleteDuplicates(dummy.next);\n    bool first = true;\n    while (head) { if (!first) cout << \" \"; cout << head->val; first = false; head = head->next; }\n    return 0;\n}",
        "explanation": "Single linear traversal in O(n) time and O(1) space."
      },
      {
        "language": "java",
        "starterCode": "public static ListNode deleteDuplicates(ListNode head) {\n    // Return head\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int i = 0; i < n; i++) { cur.next = new ListNode(sc.nextInt()); cur = cur.next; }\n        ListNode head = deleteDuplicates(dummy.next);\n        StringBuilder sb = new StringBuilder();\n        while (head != null) { if (sb.length() > 0) sb.append(' '); sb.append(head.val); head = head.next; }\n        System.out.print(sb.toString());\n    }\n}",
        "explanation": "Because the list is sorted, duplicates are always adjacent."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function deleteDuplicates(head) {\n    let cur = head;\n    while (cur && cur.next) {\n        if (cur.val === cur.next.val) cur.next = cur.next.next;\n        else cur = cur.next;\n    }\n    return head;\n}"
      },
      {
        "language": "c++",
        "completeCode": "ListNode* deleteDuplicates(ListNode* head) {\n    ListNode* cur = head;\n    while (cur && cur->next) {\n        if (cur->val == cur->next->val) cur->next = cur->next->next;\n        else cur = cur->next;\n    }\n    return head;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static ListNode deleteDuplicates(ListNode head) {\n    ListNode cur = head;\n    while (cur != null && cur.next != null) {\n        if (cur.val == cur.next.val) cur.next = cur.next.next;\n        else cur = cur.next;\n    }\n    return head;\n}"
      }
    ]
  },
  {
    "title": "Add Two Numbers",
    "description": "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each node contains a single digit. Add the two numbers and return the sum as a linked list in reverse order.\n\nInput Format:\n- First line: n1 and n2\n- Second line: n1 digits of first number (reverse order)\n- Third line: n2 digits of second number (reverse order)\n\nOutput Format:\n- Space-separated digits of the sum in reverse order.",
    "difficulty": "medium",
    "tags": "linkedList",
    "visibleTestCases": [
      {
        "input": "3 3\n2 4 3\n5 6 4",
        "output": "7 0 8",
        "explanation": "342 + 465 = 807 -> 7 0 8."
      },
      {
        "input": "1 1\n0\n0",
        "output": "0",
        "explanation": "0 + 0 = 0."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "7 4\n9 9 9 9 9 9 9\n9 9 9 9",
        "output": "8 9 9 9 0 0 0 1"
      },
      {
        "input": "2 1\n9 9\n1",
        "output": "0 0 1"
      },
      {
        "input": "3 2\n1 2 3\n4 5",
        "output": "5 7 3"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function addTwoNumbers(l1, l2) {\n    // Return head of sum list\n}",
        "driverCode": "const fs = require('fs');\nclass ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst n1 = data[idx++], n2 = data[idx++];\nlet d1 = new ListNode(0), c1 = d1;\nfor (let i = 0; i < n1; i++) { c1.next = new ListNode(data[idx++]); c1 = c1.next; }\nlet d2 = new ListNode(0), c2 = d2;\nfor (let i = 0; i < n2; i++) { c2.next = new ListNode(data[idx++]); c2 = c2.next; }\n\n{{USER_CODE}}\n\nlet head = addTwoNumbers(d1.next, d2.next);\nconst out = [];\nwhile (head) { out.push(head.val); head = head.next; }\nconsole.log(out.join(' '));",
        "explanation": "Simulate elementary addition digit-by-digit while tracking carry."
      },
      {
        "language": "c++",
        "starterCode": "ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n    // Return head of sum list\n}",
        "driverCode": "#include <iostream>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };\n\n{{USER_CODE}}\n\nint main() {\n    int n1, n2; cin >> n1 >> n2;\n    ListNode d1(0), d2(0); ListNode *c1 = &d1, *c2 = &d2;\n    for (int i = 0; i < n1; i++) { int x; cin >> x; c1->next = new ListNode(x); c1 = c1->next; }\n    for (int i = 0; i < n2; i++) { int x; cin >> x; c2->next = new ListNode(x); c2 = c2->next; }\n    ListNode* head = addTwoNumbers(d1.next, d2.next);\n    bool first = true;\n    while (head) { if (!first) cout << \" \"; cout << head->val; first = false; head = head->next; }\n    return 0;\n}",
        "explanation": "Loop while l1, l2, or carry is non-zero."
      },
      {
        "language": "java",
        "starterCode": "public static ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n    // Return head of sum list\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n1 = sc.nextInt(), n2 = sc.nextInt();\n        ListNode d1 = new ListNode(0), c1 = d1;\n        for (int i = 0; i < n1; i++) { c1.next = new ListNode(sc.nextInt()); c1 = c1.next; }\n        ListNode d2 = new ListNode(0), c2 = d2;\n        for (int i = 0; i < n2; i++) { c2.next = new ListNode(sc.nextInt()); c2 = c2.next; }\n        ListNode head = addTwoNumbers(d1.next, d2.next);\n        StringBuilder sb = new StringBuilder();\n        while (head != null) { if (sb.length() > 0) sb.append(' '); sb.append(head.val); head = head.next; }\n        System.out.print(sb.toString());\n    }\n}",
        "explanation": "Use a dummy node to build the result list in O(max(n1, n2)) time."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function addTwoNumbers(l1, l2) {\n    const dummy = new ListNode(0);\n    let cur = dummy, carry = 0;\n    while (l1 || l2 || carry) {\n        const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;\n        carry = Math.floor(sum / 10);\n        cur.next = new ListNode(sum % 10);\n        cur = cur.next;\n        if (l1) l1 = l1.next;\n        if (l2) l2 = l2.next;\n    }\n    return dummy.next;\n}"
      },
      {
        "language": "c++",
        "completeCode": "ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n    ListNode dummy(0);\n    ListNode* cur = &dummy;\n    int carry = 0;\n    while (l1 || l2 || carry) {\n        int sum = (l1 ? l1->val : 0) + (l2 ? l2->val : 0) + carry;\n        carry = sum / 10;\n        cur->next = new ListNode(sum % 10);\n        cur = cur->next;\n        if (l1) l1 = l1->next;\n        if (l2) l2 = l2->next;\n    }\n    return dummy.next;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n    ListNode dummy = new ListNode(0), cur = dummy;\n    int carry = 0;\n    while (l1 != null || l2 != null || carry != 0) {\n        int sum = (l1 != null ? l1.val : 0) + (l2 != null ? l2.val : 0) + carry;\n        carry = sum / 10;\n        cur.next = new ListNode(sum % 10);\n        cur = cur.next;\n        if (l1 != null) l1 = l1.next;\n        if (l2 != null) l2 = l2.next;\n    }\n    return dummy.next;\n}"
      }
    ]
  },
  {
    "title": "Swap Nodes in Pairs",
    "description": "Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list's nodes.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers\n\nOutput Format:\n- n space-separated integers after swapping pairs.",
    "difficulty": "medium",
    "tags": "linkedList",
    "visibleTestCases": [
      {
        "input": "4\n1 2 3 4",
        "output": "2 1 4 3",
        "explanation": "Pairs (1,2) and (3,4) are swapped."
      },
      {
        "input": "3\n1 2 3",
        "output": "2 1 3",
        "explanation": "Pair (1,2) is swapped; 3 remains at the end."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1",
        "output": "1"
      },
      {
        "input": "2\n5 6",
        "output": "6 5"
      },
      {
        "input": "6\n10 20 30 40 50 60",
        "output": "20 10 40 30 60 50"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function swapPairs(head) {\n    // Return new head\n}",
        "driverCode": "const fs = require('fs');\nclass ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nlet dummy = new ListNode(0), cur = dummy;\nfor (let i = 0; i < n; i++) { cur.next = new ListNode(data[i + 1]); cur = cur.next; }\n\n{{USER_CODE}}\n\nlet head = swapPairs(dummy.next);\nconst out = [];\nwhile (head) { out.push(head.val); head = head.next; }\nconsole.log(out.join(' '));",
        "explanation": "Use a dummy node and rewire prev -> second -> first -> nextPair."
      },
      {
        "language": "c++",
        "starterCode": "ListNode* swapPairs(ListNode* head) {\n    // Return new head\n}",
        "driverCode": "#include <iostream>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    ListNode dummy(0); ListNode* cur = &dummy;\n    for (int i = 0; i < n; i++) { int x; cin >> x; cur->next = new ListNode(x); cur = cur->next; }\n    ListNode* head = swapPairs(dummy.next);\n    bool first = true;\n    while (head) { if (!first) cout << \" \"; cout << head->val; first = false; head = head->next; }\n    return 0;\n}",
        "explanation": "Iterative pointer rewiring in O(n) time and O(1) space."
      },
      {
        "language": "java",
        "starterCode": "public static ListNode swapPairs(ListNode head) {\n    // Return new head\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int i = 0; i < n; i++) { cur.next = new ListNode(sc.nextInt()); cur = cur.next; }\n        ListNode head = swapPairs(dummy.next);\n        StringBuilder sb = new StringBuilder();\n        while (head != null) { if (sb.length() > 0) sb.append(' '); sb.append(head.val); head = head.next; }\n        System.out.print(sb.toString());\n    }\n}",
        "explanation": "Swap adjacent node links iteratively using a sentinel dummy head."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function swapPairs(head) {\n    const dummy = new ListNode(0, head);\n    let prev = dummy;\n    while (prev.next && prev.next.next) {\n        const first = prev.next, second = first.next;\n        first.next = second.next;\n        second.next = first;\n        prev.next = second;\n        prev = first;\n    }\n    return dummy.next;\n}"
      },
      {
        "language": "c++",
        "completeCode": "ListNode* swapPairs(ListNode* head) {\n    ListNode dummy(0); dummy.next = head;\n    ListNode* prev = &dummy;\n    while (prev->next && prev->next->next) {\n        ListNode *first = prev->next, *second = first->next;\n        first->next = second->next;\n        second->next = first;\n        prev->next = second;\n        prev = first;\n    }\n    return dummy.next;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static ListNode swapPairs(ListNode head) {\n    ListNode dummy = new ListNode(0); dummy.next = head;\n    ListNode prev = dummy;\n    while (prev.next != null && prev.next.next != null) {\n        ListNode first = prev.next, second = first.next;\n        first.next = second.next;\n        second.next = first;\n        prev.next = second;\n        prev = first;\n    }\n    return dummy.next;\n}"
      }
    ]
  },
  {
    "title": "Odd Even Linked List",
    "description": "Given the head of a singly linked list, group all the nodes with odd indices together followed by the nodes with even indices, and return the reordered list. The first node is considered odd, the second even, etc.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers\n\nOutput Format:\n- n space-separated integers of the reordered list.",
    "difficulty": "medium",
    "tags": "linkedList",
    "visibleTestCases": [
      {
        "input": "5\n1 2 3 4 5",
        "output": "1 3 5 2 4",
        "explanation": "Odd positions [1,3,5] followed by even positions [2,4]."
      },
      {
        "input": "7\n2 1 3 5 6 4 7",
        "output": "2 3 6 7 1 5 4",
        "explanation": "Odd positions [2,3,6,7] then even positions [1,5,4]."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n10",
        "output": "10"
      },
      {
        "input": "2\n1 2",
        "output": "1 2"
      },
      {
        "input": "4\n10 20 30 40",
        "output": "10 30 20 40"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function oddEvenList(head) {\n    // Return reordered head\n}",
        "driverCode": "const fs = require('fs');\nclass ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nlet dummy = new ListNode(0), cur = dummy;\nfor (let i = 0; i < n; i++) { cur.next = new ListNode(data[i + 1]); cur = cur.next; }\n\n{{USER_CODE}}\n\nlet head = oddEvenList(dummy.next);\nconst out = [];\nwhile (head) { out.push(head.val); head = head.next; }\nconsole.log(out.join(' '));",
        "explanation": "Maintain separate odd and even chains, then attach evenHead to odd.next."
      },
      {
        "language": "c++",
        "starterCode": "ListNode* oddEvenList(ListNode* head) {\n    // Return reordered head\n}",
        "driverCode": "#include <iostream>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    ListNode dummy(0); ListNode* cur = &dummy;\n    for (int i = 0; i < n; i++) { int x; cin >> x; cur->next = new ListNode(x); cur = cur->next; }\n    ListNode* head = oddEvenList(dummy.next);\n    bool first = true;\n    while (head) { if (!first) cout << \" \"; cout << head->val; first = false; head = head->next; }\n    return 0;\n}",
        "explanation": "In-place pointer separation in O(n) time and O(1) space."
      },
      {
        "language": "java",
        "starterCode": "public static ListNode oddEvenList(ListNode head) {\n    // Return reordered head\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int i = 0; i < n; i++) { cur.next = new ListNode(sc.nextInt()); cur = cur.next; }\n        ListNode head = oddEvenList(dummy.next);\n        StringBuilder sb = new StringBuilder();\n        while (head != null) { if (sb.length() > 0) sb.append(' '); sb.append(head.val); head = head.next; }\n        System.out.print(sb.toString());\n    }\n}",
        "explanation": "Weave odd and even pointers in one pass, then link odd tail to evenHead."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function oddEvenList(head) {\n    if (!head || !head.next) return head;\n    let odd = head, even = head.next, evenHead = even;\n    while (even && even.next) {\n        odd.next = even.next; odd = odd.next;\n        even.next = odd.next; even = even.next;\n    }\n    odd.next = evenHead;\n    return head;\n}"
      },
      {
        "language": "c++",
        "completeCode": "ListNode* oddEvenList(ListNode* head) {\n    if (!head || !head->next) return head;\n    ListNode *odd = head, *even = head->next, *evenHead = even;\n    while (even && even->next) {\n        odd->next = even->next; odd = odd->next;\n        even->next = odd->next; even = even->next;\n    }\n    odd->next = evenHead;\n    return head;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static ListNode oddEvenList(ListNode head) {\n    if (head == null || head.next == null) return head;\n    ListNode odd = head, even = head.next, evenHead = even;\n    while (even != null && even.next != null) {\n        odd.next = even.next; odd = odd.next;\n        even.next = odd.next; even = even.next;\n    }\n    odd.next = evenHead;\n    return head;\n}"
      }
    ]
  },
  {
    "title": "Merge k Sorted Lists",
    "description": "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.\n\nInput Format:\n- First line: k (number of lists)\n- Next k lines: first integer m (length of list), followed by m sorted integers\n\nOutput Format:\n- Space-separated values of the merged sorted list.",
    "difficulty": "hard",
    "tags": "linkedList",
    "visibleTestCases": [
      {
        "input": "3\n3 1 4 5\n3 1 3 4\n2 2 6",
        "output": "1 1 2 3 4 4 5 6",
        "explanation": "Merging [1,4,5], [1,3,4], [2,6] produces [1,1,2,3,4,4,5,6]."
      },
      {
        "input": "2\n2 1 3\n2 2 4",
        "output": "1 2 3 4",
        "explanation": "Merging [1,3] and [2,4] yields [1,2,3,4]."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n3 5 10 15",
        "output": "5 10 15"
      },
      {
        "input": "3\n1 3\n1 1\n1 2",
        "output": "1 2 3"
      },
      {
        "input": "4\n2 -5 0\n2 -3 4\n1 2\n2 -1 10",
        "output": "-5 -3 -1 0 2 4 10"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function mergeKLists(lists) {\n    // lists is an array of ListNode heads\n}",
        "driverCode": "const fs = require('fs');\nclass ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst k = data[idx++];\nconst lists = [];\nfor (let i = 0; i < k; i++) {\n    const m = data[idx++];\n    let dummy = new ListNode(0), cur = dummy;\n    for (let j = 0; j < m; j++) { cur.next = new ListNode(data[idx++]); cur = cur.next; }\n    lists.push(dummy.next);\n}\n\n{{USER_CODE}}\n\nlet head = mergeKLists(lists);\nconst out = [];\nwhile (head) { out.push(head.val); head = head.next; }\nconsole.log(out.join(' '));",
        "explanation": "Use divide-and-conquer pairwise merging or a min-heap for O(N log k) time."
      },
      {
        "language": "c++",
        "starterCode": "ListNode* mergeKLists(vector<ListNode*>& lists) {\n    // Return merged ListNode head\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };\n\n{{USER_CODE}}\n\nint main() {\n    int k; cin >> k;\n    vector<ListNode*> lists(k, nullptr);\n    for (int i = 0; i < k; i++) {\n        int m; cin >> m;\n        ListNode dummy(0); ListNode* cur = &dummy;\n        for (int j = 0; j < m; j++) { int x; cin >> x; cur->next = new ListNode(x); cur = cur->next; }\n        lists[i] = dummy.next;\n    }\n    ListNode* head = mergeKLists(lists);\n    bool first = true;\n    while (head) { if (!first) cout << \" \"; cout << head->val; first = false; head = head->next; }\n    return 0;\n}",
        "explanation": "Min-heap (priority_queue) merges k lists in O(N log k) time."
      },
      {
        "language": "java",
        "starterCode": "public static ListNode mergeKLists(ListNode[] lists) {\n    // Return merged ListNode head\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int k = sc.nextInt();\n        ListNode[] lists = new ListNode[k];\n        for (int i = 0; i < k; i++) {\n            int m = sc.nextInt();\n            ListNode dummy = new ListNode(0), cur = dummy;\n            for (int j = 0; j < m; j++) { cur.next = new ListNode(sc.nextInt()); cur = cur.next; }\n            lists[i] = dummy.next;\n        }\n        ListNode head = mergeKLists(lists);\n        StringBuilder sb = new StringBuilder();\n        while (head != null) { if (sb.length() > 0) sb.append(' '); sb.append(head.val); head = head.next; }\n        System.out.print(sb.toString());\n    }\n}",
        "explanation": "Use PriorityQueue<ListNode> ordered by node value."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function mergeKLists(lists) {\n    const mergeTwo = (a, b) => {\n        const dummy = new ListNode(0); let cur = dummy;\n        while (a && b) {\n            if (a.val <= b.val) { cur.next = a; a = a.next; }\n            else { cur.next = b; b = b.next; }\n            cur = cur.next;\n        }\n        cur.next = a || b;\n        return dummy.next;\n    };\n    if (!lists.length) return null;\n    let interval = 1;\n    while (interval < lists.length) {\n        for (let i = 0; i + interval < lists.length; i += interval * 2) {\n            lists[i] = mergeTwo(lists[i], lists[i + interval]);\n        }\n        interval *= 2;\n    }\n    return lists[0];\n}"
      },
      {
        "language": "c++",
        "completeCode": "ListNode* mergeKLists(vector<ListNode*>& lists) {\n    auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };\n    priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq(cmp);\n    for (auto l : lists) if (l) pq.push(l);\n    ListNode dummy(0); ListNode* cur = &dummy;\n    while (!pq.empty()) {\n        ListNode* node = pq.top(); pq.pop();\n        cur->next = node; cur = cur->next;\n        if (node->next) pq.push(node->next);\n    }\n    return dummy.next;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static ListNode mergeKLists(ListNode[] lists) {\n    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n    for (ListNode l : lists) if (l != null) pq.add(l);\n    ListNode dummy = new ListNode(0), cur = dummy;\n    while (!pq.isEmpty()) {\n        ListNode node = pq.poll();\n        cur.next = node; cur = cur.next;\n        if (node.next != null) pq.add(node.next);\n    }\n    return dummy.next;\n}"
      }
    ]
  },
  {
    "title": "Find if Path Exists in Graph",
    "description": "There is a bi-directional graph with n vertices labeled from 0 to n - 1. Given edges, source, and destination, return true if there is a valid path from source to destination, or false otherwise.\n\nInput Format:\n- First line: n m source destination\n- Next m lines: u v\n\nOutput Format:\n- true or false",
    "difficulty": "easy",
    "tags": "graph",
    "visibleTestCases": [
      {
        "input": "3 3 0 2\n0 1\n1 2\n2 0",
        "output": "true",
        "explanation": "Path 0 -> 1 -> 2 exists."
      },
      {
        "input": "6 5 0 5\n0 1\n0 2\n3 5\n5 4\n4 3",
        "output": "false",
        "explanation": "0 and 5 are in separate components."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1 0 0 0",
        "output": "true"
      },
      {
        "input": "4 2 0 3\n0 1\n2 3",
        "output": "false"
      },
      {
        "input": "5 4 0 4\n0 1\n1 2\n2 3\n3 4",
        "output": "true"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function validPath(n, edges, source, destination) {\n    // Return boolean\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst n = data[idx++], m = data[idx++], src = data[idx++], dst = data[idx++];\nconst edges = [];\nfor (let i = 0; i < m; i++) edges.push([data[idx++], data[idx++]]);\n\n{{USER_CODE}}\n\nconsole.log(validPath(n, edges, src, dst) ? 'true' : 'false');",
        "explanation": "Run BFS/DFS from source or use Union-Find."
      },
      {
        "language": "c++",
        "starterCode": "bool validPath(int n, vector<vector<int>>& edges, int source, int destination) {\n    // Return bool\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n, m, src, dst; cin >> n >> m >> src >> dst;\n    vector<vector<int>> edges(m, vector<int>(2));\n    for (int i = 0; i < m; i++) cin >> edges[i][0] >> edges[i][1];\n    cout << (validPath(n, edges, src, dst) ? \"true\" : \"false\");\n    return 0;\n}",
        "explanation": "Build adjacency list and perform BFS from source."
      },
      {
        "language": "java",
        "starterCode": "public static boolean validPath(int n, int[][] edges, int source, int destination) {\n    // Return boolean\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), m = sc.nextInt(), src = sc.nextInt(), dst = sc.nextInt();\n        int[][] edges = new int[m][2];\n        for (int i = 0; i < m; i++) { edges[i][0] = sc.nextInt(); edges[i][1] = sc.nextInt(); }\n        System.out.print(validPath(n, edges, src, dst) ? \"true\" : \"false\");\n    }\n}",
        "explanation": "BFS/DFS or Disjoint Set Union solves connectivity in O(V + E)."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function validPath(n, edges, source, destination) {\n    if (source === destination) return true;\n    const adj = Array.from({ length: n }, () => []);\n    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }\n    const vis = new Uint8Array(n);\n    const q = [source]; vis[source] = 1;\n    for (let i = 0; i < q.length; i++) {\n        const u = q[i];\n        if (u === destination) return true;\n        for (const v of adj[u]) if (!vis[v]) { vis[v] = 1; q.push(v); }\n    }\n    return false;\n}"
      },
      {
        "language": "c++",
        "completeCode": "bool validPath(int n, vector<vector<int>>& edges, int source, int destination) {\n    if (source == destination) return true;\n    vector<vector<int>> adj(n);\n    for (auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }\n    vector<bool> vis(n, false);\n    queue<int> q; q.push(source); vis[source] = true;\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        if (u == destination) return true;\n        for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }\n    }\n    return false;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static boolean validPath(int n, int[][] edges, int source, int destination) {\n    if (source == destination) return true;\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n    boolean[] vis = new boolean[n];\n    Queue<Integer> q = new LinkedList<>(); q.add(source); vis[source] = true;\n    while (!q.isEmpty()) {\n        int u = q.poll();\n        if (u == destination) return true;\n        for (int v : adj.get(u)) if (!vis[v]) { vis[v] = true; q.add(v); }\n    }\n    return false;\n}"
      }
    ]
  },
  {
    "title": "Max Area of Island",
    "description": "You are given an m x n binary matrix grid. An island is a group of 1s connected 4-directionally. Return the maximum area of an island in grid. If there is no island, return 0.\n\nInput Format:\n- First line: m n\n- Next m lines: n space-separated integers (0 or 1)",
    "difficulty": "medium",
    "tags": "graph",
    "visibleTestCases": [
      {
        "input": "3 4\n0 1 1 0\n0 1 0 0\n1 0 0 1",
        "output": "3",
        "explanation": "Largest island has area 3."
      },
      {
        "input": "2 2\n0 0\n0 0",
        "output": "0",
        "explanation": "No islands exist."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2 2\n1 1\n1 1",
        "output": "4"
      },
      {
        "input": "3 3\n1 0 1\n0 1 0\n1 0 1",
        "output": "1"
      },
      {
        "input": "3 3\n1 1 0\n0 1 1\n0 0 1",
        "output": "5"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function maxAreaOfIsland(grid) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst m = data[idx++], n = data[idx++];\nconst grid = [];\nfor (let i = 0; i < m; i++) grid.push(data.slice(idx + i * n, idx + (i + 1) * n));\n\n{{USER_CODE}}\n\nconsole.log(maxAreaOfIsland(grid));",
        "explanation": "Run DFS/BFS from every unvisited 1 and track the maximum component size."
      },
      {
        "language": "c++",
        "starterCode": "int maxAreaOfIsland(vector<vector<int>>& grid) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <queue>\n#include <algorithm>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int m, n; cin >> m >> n;\n    vector<vector<int>> grid(m, vector<int>(n));\n    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) cin >> grid[i][j];\n    cout << maxAreaOfIsland(grid);\n    return 0;\n}",
        "explanation": "Each cell is visited at most once: O(m*n) time."
      },
      {
        "language": "java",
        "starterCode": "public static int maxAreaOfIsland(int[][] grid) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m = sc.nextInt(), n = sc.nextInt();\n        int[][] grid = new int[m][n];\n        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) grid[i][j] = sc.nextInt();\n        System.out.print(maxAreaOfIsland(grid));\n    }\n}",
        "explanation": "BFS/DFS computes area of each island while marking visited cells as 0."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function maxAreaOfIsland(grid) {\n    const m = grid.length, n = grid[0].length;\n    let best = 0;\n    const dfs = (r, c) => {\n        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] === 0) return 0;\n        grid[r][c] = 0;\n        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);\n    };\n    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {\n        if (grid[r][c] === 1) best = Math.max(best, dfs(r, c));\n    }\n    return best;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int maxAreaOfIsland(vector<vector<int>>& grid) {\n    int m = grid.size(), n = grid[0].size(), best = 0;\n    int dirs[5] = {0, 1, 0, -1, 0};\n    for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {\n        if (grid[r][c] == 1) {\n            int area = 0;\n            queue<pair<int,int>> q; q.push({r, c}); grid[r][c] = 0;\n            while (!q.empty()) {\n                auto [x, y] = q.front(); q.pop(); area++;\n                for (int d = 0; d < 4; d++) {\n                    int nx = x + dirs[d], ny = y + dirs[d+1];\n                    if (nx >= 0 && ny >= 0 && nx < m && ny < n && grid[nx][ny] == 1) {\n                        grid[nx][ny] = 0; q.push({nx, ny});\n                    }\n                }\n            }\n            best = max(best, area);\n        }\n    }\n    return best;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int maxAreaOfIsland(int[][] grid) {\n    int m = grid.length, n = grid[0].length, best = 0;\n    int[] dirs = {0, 1, 0, -1, 0};\n    for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {\n        if (grid[r][c] == 1) {\n            int area = 0;\n            Queue<int[]> q = new LinkedList<>(); q.add(new int[]{r, c}); grid[r][c] = 0;\n            while (!q.isEmpty()) {\n                int[] cur = q.poll(); area++;\n                for (int d = 0; d < 4; d++) {\n                    int nx = cur[0] + dirs[d], ny = cur[1] + dirs[d+1];\n                    if (nx >= 0 && ny >= 0 && nx < m && ny < n && grid[nx][ny] == 1) {\n                        grid[nx][ny] = 0; q.add(new int[]{nx, ny});\n                    }\n                }\n            }\n            best = Math.max(best, area);\n        }\n    }\n    return best;\n}"
      }
    ]
  },
  {
    "title": "Number of Provinces",
    "description": "There are n cities. Some of them are connected, while some are not. You are given an n x n matrix isConnected where isConnected[i][j] = 1 if city i and city j are directly connected, and 0 otherwise. Return the total number of provinces (connected components).\n\nInput Format:\n- First line: n\n- Next n lines: n space-separated integers (0 or 1)",
    "difficulty": "medium",
    "tags": "graph",
    "visibleTestCases": [
      {
        "input": "3\n1 1 0\n1 1 0\n0 0 1",
        "output": "2",
        "explanation": "Cities {0,1} form one province, {2} forms another."
      },
      {
        "input": "3\n1 0 0\n0 1 0\n0 0 1",
        "output": "3",
        "explanation": "All 3 cities are disconnected."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1",
        "output": "1"
      },
      {
        "input": "4\n1 1 0 0\n1 1 1 0\n0 1 1 1\n0 0 1 1",
        "output": "1"
      },
      {
        "input": "4\n1 0 1 0\n0 1 0 1\n1 0 1 0\n0 1 0 1",
        "output": "2"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function findCircleNum(isConnected) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst n = data[idx++];\nconst mat = [];\nfor (let i = 0; i < n; i++) mat.push(data.slice(idx + i * n, idx + (i + 1) * n));\n\n{{USER_CODE}}\n\nconsole.log(findCircleNum(mat));",
        "explanation": "Count connected components using DFS, BFS, or Union-Find."
      },
      {
        "language": "c++",
        "starterCode": "int findCircleNum(vector<vector<int>>& isConnected) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<vector<int>> mat(n, vector<int>(n));\n    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) cin >> mat[i][j];\n    cout << findCircleNum(mat);\n    return 0;\n}",
        "explanation": "Traverse adjacency matrix with a visited array in O(n^2) time."
      },
      {
        "language": "java",
        "starterCode": "public static int findCircleNum(int[][] isConnected) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[][] mat = new int[n][n];\n        for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) mat[i][j] = sc.nextInt();\n        System.out.print(findCircleNum(mat));\n    }\n}",
        "explanation": "Each BFS/DFS launch from an unvisited city discovers one province."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function findCircleNum(isConnected) {\n    const n = isConnected.length;\n    const vis = new Uint8Array(n);\n    let provinces = 0;\n    const dfs = (u) => {\n        vis[u] = 1;\n        for (let v = 0; v < n; v++) if (isConnected[u][v] === 1 && !vis[v]) dfs(v);\n    };\n    for (let i = 0; i < n; i++) if (!vis[i]) { provinces++; dfs(i); }\n    return provinces;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int findCircleNum(vector<vector<int>>& isConnected) {\n    int n = isConnected.size(), provinces = 0;\n    vector<bool> vis(n, false);\n    for (int i = 0; i < n; i++) {\n        if (!vis[i]) {\n            provinces++;\n            queue<int> q; q.push(i); vis[i] = true;\n            while (!q.empty()) {\n                int u = q.front(); q.pop();\n                for (int v = 0; v < n; v++) if (isConnected[u][v] == 1 && !vis[v]) { vis[v] = true; q.push(v); }\n            }\n        }\n    }\n    return provinces;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int findCircleNum(int[][] isConnected) {\n    int n = isConnected.length, provinces = 0;\n    boolean[] vis = new boolean[n];\n    for (int i = 0; i < n; i++) {\n        if (!vis[i]) {\n            provinces++;\n            Queue<Integer> q = new LinkedList<>(); q.add(i); vis[i] = true;\n            while (!q.isEmpty()) {\n                int u = q.poll();\n                for (int v = 0; v < n; v++) if (isConnected[u][v] == 1 && !vis[v]) { vis[v] = true; q.add(v); }\n            }\n        }\n    }\n    return provinces;\n}"
      }
    ]
  },
  {
    "title": "Is Graph Bipartite",
    "description": "Given an undirected graph with n nodes (0 to n-1) and m edges, return true if and only if the graph is bipartite (can be 2-colored so no two adjacent nodes share the same color).\n\nInput Format:\n- First line: n m\n- Next m lines: u v\n\nOutput Format:\n- true or false",
    "difficulty": "medium",
    "tags": "graph",
    "visibleTestCases": [
      {
        "input": "4 4\n0 1\n1 2\n2 3\n3 0",
        "output": "true",
        "explanation": "Even cycle of length 4 is bipartite: {0,2} and {1,3}."
      },
      {
        "input": "4 5\n0 1\n0 2\n0 3\n1 2\n2 3",
        "output": "false",
        "explanation": "Contains odd cycle 0-1-2-0."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "3 3\n0 1\n1 2\n2 0",
        "output": "false"
      },
      {
        "input": "4 2\n0 1\n2 3",
        "output": "true"
      },
      {
        "input": "1 0",
        "output": "true"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function isBipartite(n, edges) {\n    // Return boolean\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst n = data[idx++], m = data[idx++];\nconst edges = [];\nfor (let i = 0; i < m; i++) edges.push([data[idx++], data[idx++]]);\n\n{{USER_CODE}}\n\nconsole.log(isBipartite(n, edges) ? 'true' : 'false');",
        "explanation": "Use BFS 2-coloring across all connected components."
      },
      {
        "language": "c++",
        "starterCode": "bool isBipartite(int n, vector<vector<int>>& edges) {\n    // Return bool\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n, m; cin >> n >> m;\n    vector<vector<int>> edges(m, vector<int>(2));\n    for (int i = 0; i < m; i++) cin >> edges[i][0] >> edges[i][1];\n    cout << (isBipartite(n, edges) ? \"true\" : \"false\");\n    return 0;\n}",
        "explanation": "Assign colors 0 and 1 via BFS; conflict means odd cycle exists."
      },
      {
        "language": "java",
        "starterCode": "public static boolean isBipartite(int n, int[][] edges) {\n    // Return boolean\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), m = sc.nextInt();\n        int[][] edges = new int[m][2];\n        for (int i = 0; i < m; i++) { edges[i][0] = sc.nextInt(); edges[i][1] = sc.nextInt(); }\n        System.out.print(isBipartite(n, edges) ? \"true\" : \"false\");\n    }\n}",
        "explanation": "2-color every unvisited component using BFS in O(V + E) time."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function isBipartite(n, edges) {\n    const adj = Array.from({ length: n }, () => []);\n    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }\n    const color = new Int8Array(n).fill(-1);\n    for (let i = 0; i < n; i++) {\n        if (color[i] !== -1) continue;\n        const q = [i]; color[i] = 0;\n        for (let h = 0; h < q.length; h++) {\n            const u = q[h];\n            for (const v of adj[u]) {\n                if (color[v] === -1) { color[v] = color[u] ^ 1; q.push(v); }\n                else if (color[v] === color[u]) return false;\n            }\n        }\n    }\n    return true;\n}"
      },
      {
        "language": "c++",
        "completeCode": "bool isBipartite(int n, vector<vector<int>>& edges) {\n    vector<vector<int>> adj(n);\n    for (auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }\n    vector<int> color(n, -1);\n    for (int i = 0; i < n; i++) {\n        if (color[i] != -1) continue;\n        queue<int> q; q.push(i); color[i] = 0;\n        while (!q.empty()) {\n            int u = q.front(); q.pop();\n            for (int v : adj[u]) {\n                if (color[v] == -1) { color[v] = color[u] ^ 1; q.push(v); }\n                else if (color[v] == color[u]) return false;\n            }\n        }\n    }\n    return true;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static boolean isBipartite(int n, int[][] edges) {\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n    int[] color = new int[n]; Arrays.fill(color, -1);\n    for (int i = 0; i < n; i++) {\n        if (color[i] != -1) continue;\n        Queue<Integer> q = new LinkedList<>(); q.add(i); color[i] = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll();\n            for (int v : adj.get(u)) {\n                if (color[v] == -1) { color[v] = color[u] ^ 1; q.add(v); }\n                else if (color[v] == color[u]) return false;\n            }\n        }\n    }\n    return true;\n}"
      }
    ]
  },
  {
    "title": "Network Delay Time",
    "description": "You are given a network of n nodes labeled from 1 to n, and directed weighted edges [u, v, w] where w is the time for a signal to travel from u to v. Send a signal from node k. Return the minimum time it takes for all n nodes to receive the signal, or -1 if impossible.\n\nInput Format:\n- First line: n m k\n- Next m lines: u v w",
    "difficulty": "medium",
    "tags": "graph",
    "visibleTestCases": [
      {
        "input": "4 3 2\n2 1 1\n2 3 1\n3 4 1",
        "output": "2",
        "explanation": "Signal reaches 1 and 3 at t=1, and 4 at t=2."
      },
      {
        "input": "2 1 2\n1 2 1",
        "output": "-1",
        "explanation": "Node 1 cannot be reached from node 2."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2 1 1\n1 2 1",
        "output": "1"
      },
      {
        "input": "3 3 1\n1 2 4\n1 3 1\n3 2 1",
        "output": "2"
      },
      {
        "input": "1 0 1",
        "output": "0"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function networkDelayTime(times, n, k) {\n    // Return minimum time or -1\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst n = data[idx++], m = data[idx++], k = data[idx++];\nconst times = [];\nfor (let i = 0; i < m; i++) times.push([data[idx++], data[idx++], data[idx++]]);\n\n{{USER_CODE}}\n\nconsole.log(networkDelayTime(times, n, k));",
        "explanation": "Run Dijkstra's shortest path algorithm from node k and take the max distance."
      },
      {
        "language": "c++",
        "starterCode": "int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n    // Return minimum time or -1\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <queue>\n#include <algorithm>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n, m, k; cin >> n >> m >> k;\n    vector<vector<int>> times(m, vector<int>(3));\n    for (int i = 0; i < m; i++) cin >> times[i][0] >> times[i][1] >> times[i][2];\n    cout << networkDelayTime(times, n, k);\n    return 0;\n}",
        "explanation": "Dijkstra with a min-heap computes shortest paths in O(E log V)."
      },
      {
        "language": "java",
        "starterCode": "public static int networkDelayTime(int[][] times, int n, int k) {\n    // Return minimum time or -1\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), m = sc.nextInt(), k = sc.nextInt();\n        int[][] times = new int[m][3];\n        for (int i = 0; i < m; i++) { times[i][0] = sc.nextInt(); times[i][1] = sc.nextInt(); times[i][2] = sc.nextInt(); }\n        System.out.print(networkDelayTime(times, n, k));\n    }\n}",
        "explanation": "Use PriorityQueue for Dijkstra and return the maximum shortest distance."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function networkDelayTime(times, n, k) {\n    const adj = Array.from({ length: n + 1 }, () => []);\n    for (const [u, v, w] of times) adj[u].push([v, w]);\n    const dist = new Array(n + 1).fill(Infinity);\n    dist[k] = 0;\n    const vis = new Uint8Array(n + 1);\n    for (let iter = 0; iter < n; iter++) {\n        let u = -1;\n        for (let i = 1; i <= n; i++) if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;\n        if (u === -1 || dist[u] === Infinity) break;\n        vis[u] = 1;\n        for (const [v, w] of adj[u]) if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;\n    }\n    let ans = 0;\n    for (let i = 1; i <= n; i++) { if (dist[i] === Infinity) return -1; ans = Math.max(ans, dist[i]); }\n    return ans;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n    vector<vector<pair<int,int>>> adj(n + 1);\n    for (auto& t : times) adj[t[0]].push_back({t[1], t[2]});\n    vector<int> dist(n + 1, 1e9); dist[k] = 0;\n    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;\n    pq.push({0, k});\n    while (!pq.empty()) {\n        auto [d, u] = pq.top(); pq.pop();\n        if (d > dist[u]) continue;\n        for (auto [v, w] : adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }\n    }\n    int ans = 0;\n    for (int i = 1; i <= n; i++) { if (dist[i] == 1e9) return -1; ans = max(ans, dist[i]); }\n    return ans;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int networkDelayTime(int[][] times, int n, int k) {\n    List<List<int[]>> adj = new ArrayList<>();\n    for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());\n    for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});\n    int[] dist = new int[n + 1]; Arrays.fill(dist, Integer.MAX_VALUE); dist[k] = 0;\n    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n    pq.add(new int[]{0, k});\n    while (!pq.isEmpty()) {\n        int[] cur = pq.poll();\n        int d = cur[0], u = cur[1];\n        if (d > dist[u]) continue;\n        for (int[] e : adj.get(u)) if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n    }\n    int ans = 0;\n    for (int i = 1; i <= n; i++) { if (dist[i] == Integer.MAX_VALUE) return -1; ans = Math.max(ans, dist[i]); }\n    return ans;\n}"
      }
    ]
  },
  {
    "title": "Word Ladder",
    "description": "Given two words beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, changing only one letter at a time where each intermediate word must exist in wordList. Return 0 if no sequence exists.\n\nInput Format:\n- First line: beginWord endWord n\n- Second line: n space-separated words",
    "difficulty": "hard",
    "tags": "graph",
    "visibleTestCases": [
      {
        "input": "hit cog 6\nhot dot dog lot log cog",
        "output": "5",
        "explanation": "hit -> hot -> dot -> dog -> cog (5 words)."
      },
      {
        "input": "hit cog 5\nhot dot dog lot log",
        "output": "0",
        "explanation": "endWord 'cog' is not in wordList."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "a c 3\na b c",
        "output": "2"
      },
      {
        "input": "cat dog 4\ncot dot dog cog",
        "output": "4"
      },
      {
        "input": "red tax 4\nted tex red tax",
        "output": "4"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function ladderLength(beginWord, endWord, wordList) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\nconst beginWord = tokens[0], endWord = tokens[1], n = Number(tokens[2]);\nconst wordList = tokens.slice(3, 3 + n);\n\n{{USER_CODE}}\n\nconsole.log(ladderLength(beginWord, endWord, wordList));",
        "explanation": "Run BFS over single-character mutations using a Set for O(1) dictionary lookups."
      },
      {
        "language": "c++",
        "starterCode": "int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <string>\n#include <unordered_set>\n#include <queue>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    string b, e; int n; cin >> b >> e >> n;\n    vector<string> list(n);\n    for (int i = 0; i < n; i++) cin >> list[i];\n    cout << ladderLength(b, e, list);\n    return 0;\n}",
        "explanation": "BFS finds the shortest transformation path in O(N * L * 26) time."
      },
      {
        "language": "java",
        "starterCode": "public static int ladderLength(String beginWord, String endWord, List<String> wordList) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String b = sc.next(), e = sc.next();\n        int n = sc.nextInt();\n        List<String> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) list.add(sc.next());\n        System.out.print(ladderLength(b, e, list));\n    }\n}",
        "explanation": "Remove visited words from the HashSet as they are enqueued."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function ladderLength(beginWord, endWord, wordList) {\n    const dict = new Set(wordList);\n    if (!dict.has(endWord)) return 0;\n    const q = [[beginWord, 1]];\n    dict.delete(beginWord);\n    for (let h = 0; h < q.length; h++) {\n        const [word, steps] = q[h];\n        if (word === endWord) return steps;\n        for (let i = 0; i < word.length; i++) {\n            for (let c = 97; c <= 122; c++) {\n                const next = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);\n                if (dict.has(next)) { dict.delete(next); q.push([next, steps + 1]); }\n            }\n        }\n    }\n    return 0;\n}"
      },
      {
        "language": "c++",
        "completeCode": "int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n    unordered_set<string> dict(wordList.begin(), wordList.end());\n    if (!dict.count(endWord)) return 0;\n    queue<pair<string,int>> q; q.push({beginWord, 1}); dict.erase(beginWord);\n    while (!q.empty()) {\n        auto [word, steps] = q.front(); q.pop();\n        if (word == endWord) return steps;\n        for (int i = 0; i < (int)word.size(); i++) {\n            char orig = word[i];\n            for (char c = 'a'; c <= 'z'; c++) {\n                word[i] = c;\n                if (dict.count(word)) { dict.erase(word); q.push({word, steps + 1}); }\n            }\n            word[i] = orig;\n        }\n    }\n    return 0;\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int ladderLength(String beginWord, String endWord, List<String> wordList) {\n    Set<String> dict = new HashSet<>(wordList);\n    if (!dict.contains(endWord)) return 0;\n    Queue<String> q = new LinkedList<>(); q.add(beginWord); dict.remove(beginWord);\n    int steps = 1;\n    while (!q.isEmpty()) {\n        int sz = q.size();\n        while (sz-- > 0) {\n            String word = q.poll();\n            if (word.equals(endWord)) return steps;\n            char[] arr = word.toCharArray();\n            for (int i = 0; i < arr.length; i++) {\n                char orig = arr[i];\n                for (char c = 'a'; c <= 'z'; c++) {\n                    arr[i] = c;\n                    String nxt = new String(arr);\n                    if (dict.remove(nxt)) q.add(nxt);\n                }\n                arr[i] = orig;\n            }\n        }\n        steps++;\n    }\n    return 0;\n}"
      }
    ]
  },
  {
    "title": "Min Cost Climbing Stairs",
    "description": "You are given an integer array cost where cost[i] is the cost of ith step on a staircase. Once you pay the cost, you can climb either 1 or 2 steps. You can start from step 0 or step 1. Return the minimum cost to reach the top of the floor.\n\nInput Format:\n- First line: n\n- Second line: n space-separated non-negative integers",
    "difficulty": "easy",
    "tags": "dp",
    "visibleTestCases": [
      {
        "input": "3\n10 15 20",
        "output": "15",
        "explanation": "Start at index 1, pay 15, climb 2 steps to top."
      },
      {
        "input": "10\n1 100 1 1 1 100 1 1 100 1",
        "output": "6",
        "explanation": "Optimal path pays 1+1+1+1+1+1 = 6."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2\n5 10",
        "output": "5"
      },
      {
        "input": "4\n0 0 0 1",
        "output": "0"
      },
      {
        "input": "5\n10 20 30 40 50",
        "output": "60"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function minCostClimbingStairs(cost) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst cost = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(minCostClimbingStairs(cost));",
        "explanation": "dp[i] = cost[i] + min(dp[i-1], dp[i-2]), optimized to O(1) space."
      },
      {
        "language": "c++",
        "starterCode": "int minCostClimbingStairs(vector<int>& cost) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> cost(n);\n    for (int i = 0; i < n; i++) cin >> cost[i];\n    cout << minCostClimbingStairs(cost);\n    return 0;\n}",
        "explanation": "Rolling two-variable DP runs in O(n) time and O(1) space."
      },
      {
        "language": "java",
        "starterCode": "public static int minCostClimbingStairs(int[] cost) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] cost = new int[n];\n        for (int i = 0; i < n; i++) cost[i] = sc.nextInt();\n        System.out.print(minCostClimbingStairs(cost));\n    }\n}",
        "explanation": "Track minimum cost to reach step i-1 and i-2."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function minCostClimbingStairs(cost) {\n    let a = cost[0], b = cost[1];\n    for (let i = 2; i < cost.length; i++) {\n        const c = cost[i] + Math.min(a, b);\n        a = b; b = c;\n    }\n    return Math.min(a, b);\n}"
      },
      {
        "language": "c++",
        "completeCode": "int minCostClimbingStairs(vector<int>& cost) {\n    int a = cost[0], b = cost[1];\n    for (int i = 2; i < (int)cost.size(); i++) {\n        int c = cost[i] + min(a, b);\n        a = b; b = c;\n    }\n    return min(a, b);\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int minCostClimbingStairs(int[] cost) {\n    int a = cost[0], b = cost[1];\n    for (int i = 2; i < cost.length; i++) {\n        int c = cost[i] + Math.min(a, b);\n        a = b; b = c;\n    }\n    return Math.min(a, b);\n}"
      }
    ]
  },
  {
    "title": "Unique Paths",
    "description": "A robot is located at the top-left corner of an m x n grid. The robot can only move either down or right at any point in time. Return the number of possible unique paths to reach the bottom-right corner.\n\nInput Format:\n- Single line: m n",
    "difficulty": "medium",
    "tags": "dp",
    "visibleTestCases": [
      {
        "input": "3 7",
        "output": "28",
        "explanation": "There are 28 unique paths in a 3x7 grid."
      },
      {
        "input": "3 2",
        "output": "3",
        "explanation": "3 paths: R-D-D, D-R-D, D-D-R."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "3 3",
        "output": "6"
      },
      {
        "input": "7 3",
        "output": "28"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function uniquePaths(m, n) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst [m, n] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n\n{{USER_CODE}}\n\nconsole.log(uniquePaths(m, n));",
        "explanation": "1D DP row where dp[j] += dp[j-1] gives O(m*n) time and O(n) space."
      },
      {
        "language": "c++",
        "starterCode": "int uniquePaths(int m, int n) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int m, n; cin >> m >> n;\n    cout << uniquePaths(m, n);\n    return 0;\n}",
        "explanation": "Each cell is the sum of ways from above and from the left."
      },
      {
        "language": "java",
        "starterCode": "public static int uniquePaths(int m, int n) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(uniquePaths(sc.nextInt(), sc.nextInt()));\n    }\n}",
        "explanation": "Space-optimized 1D DP array of length n."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function uniquePaths(m, n) {\n    const dp = new Array(n).fill(1);\n    for (let i = 1; i < m; i++) {\n        for (let j = 1; j < n; j++) dp[j] += dp[j - 1];\n    }\n    return dp[n - 1];\n}"
      },
      {
        "language": "c++",
        "completeCode": "int uniquePaths(int m, int n) {\n    vector<int> dp(n, 1);\n    for (int i = 1; i < m; i++) {\n        for (int j = 1; j < n; j++) dp[j] += dp[j - 1];\n    }\n    return dp[n - 1];\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int uniquePaths(int m, int n) {\n    int[] dp = new int[n];\n    Arrays.fill(dp, 1);\n    for (int i = 1; i < m; i++) {\n        for (int j = 1; j < n; j++) dp[j] += dp[j - 1];\n    }\n    return dp[n - 1];\n}"
      }
    ]
  },
  {
    "title": "Minimum Path Sum",
    "description": "Given an m x n grid filled with non-negative numbers, find a path from top-left to bottom-right which minimizes the sum of all numbers along its path. You can only move either down or right.\n\nInput Format:\n- First line: m n\n- Next m lines: n space-separated integers",
    "difficulty": "medium",
    "tags": "dp",
    "visibleTestCases": [
      {
        "input": "3 3\n1 3 1\n1 5 1\n4 2 1",
        "output": "7",
        "explanation": "Path 1->3->1->1->1 minimizes the sum to 7."
      },
      {
        "input": "2 3\n1 2 3\n4 5 6",
        "output": "12",
        "explanation": "Path 1->2->3->6 gives sum 12."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1 1\n5",
        "output": "5"
      },
      {
        "input": "2 2\n1 2\n1 1",
        "output": "3"
      },
      {
        "input": "3 2\n1 2\n5 6\n1 1",
        "output": "8"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function minPathSum(grid) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet idx = 0;\nconst m = data[idx++], n = data[idx++];\nconst grid = [];\nfor (let i = 0; i < m; i++) grid.push(data.slice(idx + i * n, idx + (i + 1) * n));\n\n{{USER_CODE}}\n\nconsole.log(minPathSum(grid));",
        "explanation": "dp[r][c] = grid[r][c] + min(dp[r-1][c], dp[r][c-1])."
      },
      {
        "language": "c++",
        "starterCode": "int minPathSum(vector<vector<int>>& grid) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int m, n; cin >> m >> n;\n    vector<vector<int>> grid(m, vector<int>(n));\n    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) cin >> grid[i][j];\n    cout << minPathSum(grid);\n    return 0;\n}",
        "explanation": "Update grid in-place or with a 1D DP array in O(m*n) time."
      },
      {
        "language": "java",
        "starterCode": "public static int minPathSum(int[][] grid) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m = sc.nextInt(), n = sc.nextInt();\n        int[][] grid = new int[m][n];\n        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) grid[i][j] = sc.nextInt();\n        System.out.print(minPathSum(grid));\n    }\n}",
        "explanation": "Classic 2D grid DP."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function minPathSum(grid) {\n    const m = grid.length, n = grid[0].length;\n    for (let i = 0; i < m; i++) {\n        for (let j = 0; j < n; j++) {\n            if (i === 0 && j === 0) continue;\n            else if (i === 0) grid[i][j] += grid[i][j - 1];\n            else if (j === 0) grid[i][j] += grid[i - 1][j];\n            else grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1]);\n        }\n    }\n    return grid[m - 1][n - 1];\n}"
      },
      {
        "language": "c++",
        "completeCode": "int minPathSum(vector<vector<int>>& grid) {\n    int m = grid.size(), n = grid[0].size();\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            if (i == 0 && j == 0) continue;\n            else if (i == 0) grid[i][j] += grid[i][j - 1];\n            else if (j == 0) grid[i][j] += grid[i - 1][j];\n            else grid[i][j] += min(grid[i - 1][j], grid[i][j - 1]);\n        }\n    }\n    return grid[m - 1][n - 1];\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int minPathSum(int[][] grid) {\n    int m = grid.length, n = grid[0].length;\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            if (i == 0 && j == 0) continue;\n            else if (i == 0) grid[i][j] += grid[i][j - 1];\n            else if (j == 0) grid[i][j] += grid[i - 1][j];\n            else grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1]);\n        }\n    }\n    return grid[m - 1][n - 1];\n}"
      }
    ]
  },
  {
    "title": "Partition Equal Subset Sum",
    "description": "Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal, or false otherwise.\n\nInput Format:\n- First line: n\n- Second line: n space-separated positive integers\n\nOutput Format:\n- true or false",
    "difficulty": "medium",
    "tags": "dp",
    "visibleTestCases": [
      {
        "input": "4\n1 5 11 5",
        "output": "true",
        "explanation": "Partition into [1, 5, 5] and [11]."
      },
      {
        "input": "4\n1 2 3 5",
        "output": "false",
        "explanation": "Total sum is 11 (odd), cannot partition equally."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n2",
        "output": "false"
      },
      {
        "input": "4\n2 2 1 1",
        "output": "true"
      },
      {
        "input": "3\n1 2 5",
        "output": "false"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function canPartition(nums) {\n    // Return boolean\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst nums = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(canPartition(nums) ? 'true' : 'false');",
        "explanation": "0/1 Knapsack subset-sum DP targeting totalSum / 2."
      },
      {
        "language": "c++",
        "starterCode": "bool canPartition(vector<int>& nums) {\n    // Return bool\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <numeric>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << (canPartition(nums) ? \"true\" : \"false\");\n    return 0;\n}",
        "explanation": "Iterate sums backward from target down to num to avoid reusing elements."
      },
      {
        "language": "java",
        "starterCode": "public static boolean canPartition(int[] nums) {\n    // Return boolean\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(canPartition(nums) ? \"true\" : \"false\");\n    }\n}",
        "explanation": "1D boolean DP array solves subset sum in O(n * target) time."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function canPartition(nums) {\n    const sum = nums.reduce((a, b) => a + b, 0);\n    if (sum % 2 !== 0) return false;\n    const target = sum / 2;\n    const dp = new Uint8Array(target + 1);\n    dp[0] = 1;\n    for (const x of nums) {\n        for (let s = target; s >= x; s--) if (dp[s - x]) dp[s] = 1;\n    }\n    return dp[target] === 1;\n}"
      },
      {
        "language": "c++",
        "completeCode": "bool canPartition(vector<int>& nums) {\n    int sum = accumulate(nums.begin(), nums.end(), 0);\n    if (sum % 2 != 0) return false;\n    int target = sum / 2;\n    vector<bool> dp(target + 1, false);\n    dp[0] = true;\n    for (int x : nums) {\n        for (int s = target; s >= x; s--) if (dp[s - x]) dp[s] = true;\n    }\n    return dp[target];\n}"
      },
      {
        "language": "java",
        "completeCode": "public static boolean canPartition(int[] nums) {\n    int sum = 0;\n    for (int x : nums) sum += x;\n    if (sum % 2 != 0) return false;\n    int target = sum / 2;\n    boolean[] dp = new boolean[target + 1];\n    dp[0] = true;\n    for (int x : nums) {\n        for (int s = target; s >= x; s--) if (dp[s - x]) dp[s] = true;\n    }\n    return dp[target];\n}"
      }
    ]
  },
  {
    "title": "Decode Ways",
    "description": "A message containing letters A-Z can be encoded into numbers using 'A'->'1', 'B'->'2', ..., 'Z'->'26'. Given a string s containing only digits, return the number of ways to decode it.\n\nInput Format:\n- Single line: digit string s",
    "difficulty": "medium",
    "tags": "dp",
    "visibleTestCases": [
      {
        "input": "12",
        "output": "2",
        "explanation": "'12' can be decoded as 'AB' (1 2) or 'L' (12)."
      },
      {
        "input": "226",
        "output": "3",
        "explanation": "'226' can be decoded as 'BZ', 'VF', or 'BBF'."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "06",
        "output": "0"
      },
      {
        "input": "10",
        "output": "1"
      },
      {
        "input": "11106",
        "output": "2"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function numDecodings(s) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst s = fs.readFileSync(0, 'utf8').trim();\n\n{{USER_CODE}}\n\nconsole.log(numDecodings(s));",
        "explanation": "1D DP checking valid 1-digit ('1'..'9') and 2-digit ('10'..'26') decodings."
      },
      {
        "language": "c++",
        "starterCode": "int numDecodings(string s) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    string s; cin >> s;\n    cout << numDecodings(s);\n    return 0;\n}",
        "explanation": "Bottom-up DP in O(n) time."
      },
      {
        "language": "java",
        "starterCode": "public static int numDecodings(String s) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(numDecodings(sc.next()));\n    }\n}",
        "explanation": "Handle leading zeros carefully as '0' cannot be decoded alone."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function numDecodings(s) {\n    if (!s || s[0] === '0') return 0;\n    const n = s.length;\n    const dp = new Array(n + 1).fill(0);\n    dp[0] = 1; dp[1] = 1;\n    for (let i = 2; i <= n; i++) {\n        if (s[i - 1] !== '0') dp[i] += dp[i - 1];\n        const two = Number(s.slice(i - 2, i));\n        if (two >= 10 && two <= 26) dp[i] += dp[i - 2];\n    }\n    return dp[n];\n}"
      },
      {
        "language": "c++",
        "completeCode": "int numDecodings(string s) {\n    if (s.empty() || s[0] == '0') return 0;\n    int n = s.size();\n    vector<int> dp(n + 1, 0);\n    dp[0] = 1; dp[1] = 1;\n    for (int i = 2; i <= n; i++) {\n        if (s[i - 1] != '0') dp[i] += dp[i - 1];\n        int two = stoi(s.substr(i - 2, 2));\n        if (two >= 10 && two <= 26) dp[i] += dp[i - 2];\n    }\n    return dp[n];\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int numDecodings(String s) {\n    if (s.isEmpty() || s.charAt(0) == '0') return 0;\n    int n = s.length();\n    int[] dp = new int[n + 1];\n    dp[0] = 1; dp[1] = 1;\n    for (int i = 2; i <= n; i++) {\n        if (s.charAt(i - 1) != '0') dp[i] += dp[i - 1];\n        int two = Integer.parseInt(s.substring(i - 2, i));\n        if (two >= 10 && two <= 26) dp[i] += dp[i - 2];\n    }\n    return dp[n];\n}"
      }
    ]
  },
  {
    "title": "Burst Balloons",
    "description": "You are given n balloons, indexed from 0 to n - 1, each painted with a number in array nums. If you burst balloon i, you get nums[i - 1] * nums[i] * nums[i + 1] coins (out-of-bounds values count as 1). Return the maximum coins you can collect by bursting all balloons wisely.\n\nInput Format:\n- First line: n\n- Second line: n space-separated integers",
    "difficulty": "hard",
    "tags": "dp",
    "visibleTestCases": [
      {
        "input": "4\n3 1 5 8",
        "output": "167",
        "explanation": "Optimal bursting yields 3*1*5 + 3*5*8 + 1*3*8 + 1*8*1 = 167."
      },
      {
        "input": "2\n1 5",
        "output": "10",
        "explanation": "Burst 1 (1*1*5=5), then burst 5 (1*5*1=5), total 10."
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n7",
        "output": "7"
      },
      {
        "input": "3\n2 3 4",
        "output": "36"
      },
      {
        "input": "3\n1 2 3",
        "output": "12"
      }
    ],
    "templates": [
      {
        "language": "javascript",
        "starterCode": "function maxCoins(nums) {\n    // Write your code here\n}",
        "driverCode": "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0];\nconst nums = data.slice(1, 1 + n);\n\n{{USER_CODE}}\n\nconsole.log(maxCoins(nums));",
        "explanation": "Interval DP: pad with 1 on both ends and pick the LAST balloon k to burst in (l, r)."
      },
      {
        "language": "c++",
        "starterCode": "int maxCoins(vector<int>& nums) {\n    // Write your code here\n}",
        "driverCode": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n{{USER_CODE}}\n\nint main() {\n    int n; cin >> n;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << maxCoins(nums);\n    return 0;\n}",
        "explanation": "Interval DP runs in O(n^3) time and O(n^2) space."
      },
      {
        "language": "java",
        "starterCode": "public static int maxCoins(int[] nums) {\n    // Write your code here\n}",
        "driverCode": "import java.util.*;\n\npublic class Main {\n    {{USER_CODE}}\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.print(maxCoins(nums));\n    }\n}",
        "explanation": "Thinking in reverse (which balloon bursts last) makes subproblems independent."
      }
    ],
    "referenceSolution": [
      {
        "language": "javascript",
        "completeCode": "function maxCoins(nums) {\n    const arr = [1, ...nums, 1];\n    const n = arr.length;\n    const dp = Array.from({ length: n }, () => new Array(n).fill(0));\n    for (let len = 2; len < n; len++) {\n        for (let l = 0; l + len < n; l++) {\n            const r = l + len;\n            for (let k = l + 1; k < r; k++) {\n                dp[l][r] = Math.max(dp[l][r], arr[l] * arr[k] * arr[r] + dp[l][k] + dp[k][r]);\n            }\n        }\n    }\n    return dp[0][n - 1];\n}"
      },
      {
        "language": "c++",
        "completeCode": "int maxCoins(vector<int>& nums) {\n    vector<int> arr = {1};\n    arr.insert(arr.end(), nums.begin(), nums.end());\n    arr.push_back(1);\n    int n = arr.size();\n    vector<vector<int>> dp(n, vector<int>(n, 0));\n    for (int len = 2; len < n; len++) {\n        for (int l = 0; l + len < n; l++) {\n            int r = l + len;\n            for (int k = l + 1; k < r; k++) {\n                dp[l][r] = max(dp[l][r], arr[l] * arr[k] * arr[r] + dp[l][k] + dp[k][r]);\n            }\n        }\n    }\n    return dp[0][n - 1];\n}"
      },
      {
        "language": "java",
        "completeCode": "public static int maxCoins(int[] nums) {\n    int n = nums.length + 2;\n    int[] arr = new int[n];\n    arr[0] = 1; arr[n - 1] = 1;\n    for (int i = 0; i < nums.length; i++) arr[i + 1] = nums[i];\n    int[][] dp = new int[n][n];\n    for (int len = 2; len < n; len++) {\n        for (int l = 0; l + len < n; l++) {\n            int r = l + len;\n            for (int k = l + 1; k < r; k++) {\n                dp[l][r] = Math.max(dp[l][r], arr[l] * arr[k] * arr[r] + dp[l][k] + dp[k][r]);\n            }\n        }\n    }\n    return dp[0][n - 1];\n}"
      }
    ]
  }
];

module.exports = problems;
