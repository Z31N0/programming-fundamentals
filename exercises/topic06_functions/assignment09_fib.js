/*
# Recursion

Fibonacci was an Italian mathematician who lived around 1200 A.D..
He devised a sequence of numbers, called the Fibonacci-numbers which can easily expressed
as a "meervoudig functievoorschrift". We do not need to understand the implications, need or even mathematics.

We should however be able to translate this into a recursive JavaScript function.

<pre>
          /
          | 0, for n = 0
          |
fib(n) = <  1, for n = 1
          |
          | fib(n-1) + fib(n-2), else
          \
</pre>

For bigger numbers, this solution is correct but too slow.
Write a second version `fibFast` that uses a loop rather than recursion.
**Hint:** Search the internet for help.
**Hint:** Skip this *fast* exercise if you are running behind!


*/
function fib(n) {
  if (n === 0 || n === 1) {
    return n;
  } else {
    return fib(n - 1) + fib(n - 2);
  }
}

function fibFast(n) {
  let a = fib(0);
  let b = fib(1);
  
  if (n === 0 || n === 1) {
    return n;
  } else {
    for (let i = 2; i <= n; i++) {
      const next = a + b; // Calculate the next Fibonacci number
      a = b;           // Update a to the previous b
      b = next;        // Update b to the new Fibonacci number
    }

    return b;
  }
}

export {fib, fibFast};
