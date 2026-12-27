const rows = [
 ['Two Sum','Easy',['Arrays','Data Structures'],1240,'Solved'],['Maximum Subarray','Medium',['Dynamic Programming','Arrays'],980,'Attempted'],
 ['Binary Search','Easy',['Binary Search'],1570,'Unsolved'],['Shortest Path','Hard',['Graph'],320,'Unsolved'],
 ['Coin Change','Medium',['Dynamic Programming'],740,'Solved'],['Valid Parentheses','Easy',['Strings','Data Structures'],1310,'Solved'],
 ['Merge Intervals','Medium',['Sorting','Arrays'],860,'Unsolved'],['Longest Palindrome','Medium',['Strings','Dynamic Programming'],610,'Attempted'],
 ['Kth Largest Element','Medium',['Sorting','Data Structures'],700,'Unsolved'],['Number of Islands','Medium',['Graph'],820,'Solved'],
 ['Minimum Spanning Tree','Hard',['Graph','Greedy'],210,'Unsolved'],['Activity Selection','Easy',['Greedy','Sorting'],1100,'Solved'],
 ['GCD and LCM','Easy',['Mathematics'],1420,'Solved'],['Prime Sieve','Easy',['Mathematics'],1180,'Attempted'],
 ['Matrix Chain Multiplication','Hard',['Dynamic Programming'],150,'Unsolved'],['Reverse a String','Easy',['Strings'],1650,'Solved'],
 ['Rotated Array Search','Medium',['Binary Search','Arrays'],540,'Unsolved'],['Segment Tree Queries','Hard',['Data Structures'],180,'Unsolved'],
 ['Fractional Knapsack','Medium',['Greedy','Sorting'],690,'Unsolved'],['Modular Exponentiation','Medium',['Mathematics'],470,'Attempted'],
 ['Topological Order','Medium',['Graph'],520,'Unsolved'],['Anagram Groups','Medium',['Strings','Sorting'],630,'Solved'],
 ['Edit Distance','Hard',['Dynamic Programming','Strings'],240,'Attempted'],['Sort the Array','Easy',['Sorting'],1500,'Solved']
]
export const topics = ['Arrays','Strings','Sorting','Binary Search','Greedy','Graph','Dynamic Programming','Mathematics','Data Structures']
export const problems = rows.map(([title, difficulty, tags, solved, status], i) => ({ id: 1001 + i, title, difficulty, tags, solved, status }))
