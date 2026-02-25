
// 1. Array: Basic operations
console.log('Array Example:');
const arr = [1, 2, 3];
arr.push(4); // Add to end
arr.unshift(0); // Add to start
console.log(arr); // [0, 1, 2, 3, 4]
arr.pop(); // Remove from end
arr.shift(); // Remove from start
console.log(arr); // [1, 2, 3]

// 2. Stack: Using Array
console.log('\nStack Example:');
const stack = [];
stack.push(10);
stack.push(20);
console.log(stack.pop()); // 20
console.log(stack.pop()); // 10

// 3. Queue: Using Array
console.log('\nQueue Example:');
const queue = [];
queue.push('a');
queue.push('b');
console.log(queue.shift()); // 'a'
console.log(queue.shift()); // 'b'

// 4. Array: Iteration
console.log('\nArray Iteration:');
const nums = [2, 4, 6];
nums.forEach(num => console.log(num * num)); // 4, 16, 36

// 5. Stack/Queue: Palindrome check using stack
console.log('\nPalindrome Check (Stack):');
function isPalindrome(str) {
	const stack = [];
	for (let char of str) stack.push(char);
	let reversed = '';
	while (stack.length) reversed += stack.pop();
	return str === reversed;
}
console.log(isPalindrome('level')); // true
console.log(isPalindrome('hello')); // false
