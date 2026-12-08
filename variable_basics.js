// =====================================================================
//            JAVASCRIPT BASICS — VARIABLES & DATA TYPES
//            (Run this file:  node .js   — and read the output)
// =====================================================================


// ---------------------------------------------------------------------
// 1. WHAT IS A VARIABLE?
// ---------------------------------------------------------------------
// A variable is a BOX with a NAME that stores a VALUE.
//     let age = 19;
//    "age" = box name,  19 = value inside the box.
// In JS we make boxes using 3 keywords:  var, let, const

let age = 19;
console.log("1. age =", age); // 19


// ---------------------------------------------------------------------
// 2. var  (OLD way — avoid in new code)
// ---------------------------------------------------------------------
// ✅ Can RE-DECLARE   (make the same box again)
// ✅ Can RE-ASSIGN    (change the value)
// ⚠️ FUNCTION scoped  (ignores { } blocks like if / for)

var a = 20;
var a = 10;            // allowed with var (re-declare)
a = 5;                 // allowed (re-assign)
console.log("2. var a =", a); // 5

if (true) {
    var s = 10;        // declared inside { }
}
console.log("2. var s outside if =", s); // 10  -> var LEAKS out of the block!


// ---------------------------------------------------------------------
// 3. let  (MODERN way — use when value will change)
// ---------------------------------------------------------------------
// ❌ Can NOT re-declare in same scope
// ✅ Can re-assign
// ✅ BLOCK scoped  (lives only inside its { })

let b = 20;
// let b = 10;         // ❌ ERROR: Identifier 'b' has already been declared
b = 10;                // ✅ re-assign is fine
console.log("3. let b =", b); // 10

if (true) {
    let x = 99;
    console.log("3. x inside block =", x); // 99
}
// console.log(x);     // ❌ ERROR: x is not defined (it stayed inside { })

let ganesh = 19;
ganesh = 22;           // ✅ let allows change
console.log("3. ganesh =", ganesh); // 22


// ---------------------------------------------------------------------
// 4. const  (CONSTANT — use when value should NOT change)
// ---------------------------------------------------------------------
// ❌ Can NOT re-declare
// ❌ Can NOT re-assign
// ✅ BLOCK scoped
// ⚠️ MUST give a value at the time of creating it

const PI = 3.14;
// PI = 3.15;          // ❌ ERROR: Assignment to constant variable
// const y;            // ❌ ERROR: Missing initializer in const declaration
console.log("4. PI =", PI);


// ---------------------------------------------------------------------
// 5. QUICK TABLE: var vs let vs const
// ---------------------------------------------------------------------
//  Feature           | var        | let     | const
//  ------------------|------------|---------|---------
//  Re-declare        | ✅ yes     | ❌ no   | ❌ no
//  Re-assign         | ✅ yes     | ✅ yes  | ❌ no
//  Scope             | function   | block   | block
//  Hoisted?          | yes (undefined) | yes but TDZ* | yes but TDZ*
//
//  RULE OF THUMB:  use const by default, let if it changes, never var.


// ---------------------------------------------------------------------
// 6. HOISTING  (JS moves declarations to the TOP before running)
// ---------------------------------------------------------------------
console.log("6. hoisted var h =", h); // undefined (not an error!)
var h = 50;

// console.log(k);     // ❌ ERROR: Cannot access 'k' before initialization
// let k = 50;
// *TDZ = "Temporal Dead Zone": the time between start of block and the
//  let/const line. Touching the variable there = error.


// ---------------------------------------------------------------------
// 7. SCOPE  (WHERE a variable can be used)
// ---------------------------------------------------------------------
// Global scope   -> declared outside everything, usable everywhere
// Function scope -> declared inside a function, usable only in it
// Block scope    -> declared inside { } with let/const, usable only in it

let globalVar = "I am global";

function showScope() {
    let funcVar = "I am inside function";
    console.log("7.", globalVar); // ✅ works
    console.log("7.", funcVar);   // ✅ works
}
showScope();
// console.log(funcVar); // ❌ ERROR: funcVar is not defined


// ---------------------------------------------------------------------
// 8. DATA TYPES — what KIND of value is in the box
// ---------------------------------------------------------------------
// Two groups:
//   A) PRIMITIVE  (simple, single value)  -> 7 types
//   B) NON-PRIMITIVE / REFERENCE (collection) -> Object (arrays, functions too)
// Use  typeof  to check the type.


// ---------- 8A. PRIMITIVE TYPES ----------

// 1) Number  -> integers AND decimals (JS has only one number type)
let num = 42;
let price = 99.5;
console.log("8. Number:", num, price, typeof num); // number

// special numbers
console.log("8. Infinity:", 1 / 0);          // Infinity
console.log("8. NaN:", "abc" * 2);           // NaN = Not a Number

// 2) String  -> text, inside "  ",  '  '  or ` ` (backticks)
let name1 = "Ganesh";
let name2 = 'JS';
let msg = `Hello ${name1}, age ${ganesh}`;   // template literal (put variables inside)
console.log("8. String:", msg, typeof name1); // string

// 3) Boolean -> only true or false
let isStudent = true;
console.log("8. Boolean:", isStudent, typeof isStudent); // boolean

// 4) Undefined -> variable made but NO value given
let notGiven;
console.log("8. Undefined:", notGiven, typeof notGiven); // undefined

// 5) Null -> "empty on purpose" (you set it to nothing)
let empty = null;
console.log("8. Null:", empty, typeof empty); // object  <- famous JS BUG, null is NOT an object

// 6) BigInt -> very very big integers (add n at end)
let big = 123456789012345678901234567890n;
console.log("8. BigInt:", big, typeof big); // bigint

// 7) Symbol -> unique id, no two symbols are equal
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log("8. Symbol equal?", id1 === id2, typeof id1); // false, symbol


// ---------- 8B. NON-PRIMITIVE (REFERENCE) TYPES ----------

// Object -> key : value pairs
let student = {
    name: "Ganesh",
    age: 22,
    isPass: true
};
console.log("8. Object:", student.name, student["age"], typeof student); // object

// Array -> ordered list (index starts at 0)
let marks = [90, 80, 70];
console.log("8. Array:", marks[0], marks.length, typeof marks); // 90 3 object
console.log("8. Is it array?", Array.isArray(marks));            // true

// Function -> reusable block of code
function add(p, q) {
    return p + q;
}
console.log("8. Function:", add(2, 3), typeof add); // 5 function


// ---------------------------------------------------------------------
// 9. MUTABLE vs IMMUTABLE
// ---------------------------------------------------------------------
// IMMUTABLE = value itself CANNOT be changed  -> all PRIMITIVES
// MUTABLE   = value CAN be changed inside      -> OBJECTS & ARRAYS

// Primitive (immutable): string can't be changed letter by letter
let word = "cat";
word[0] = "b";                 // silently ignored
console.log("9. word =", word); // cat  (unchanged)
word = "bat";                  // this is NOT changing, it's REPLACING with new value
console.log("9. word =", word); // bat

// Object (mutable): contents can change
let person = { name: "Ravi" };
person.name = "Ganesh";        // changed inside
console.log("9. person =", person); // { name: 'Ganesh' }


// ---------------------------------------------------------------------
// 10. const + OBJECT/ARRAY  (very common confusion!)
// ---------------------------------------------------------------------
// const means you can't point the box to a NEW value.
// But if the value is an object/array, you CAN change what's INSIDE it.

const arr = [1, 2, 3];
arr.push(4);                   // ✅ allowed (changing inside)
arr[0] = 100;                  // ✅ allowed
console.log("10. const arr =", arr); // [100, 2, 3, 4]
// arr = [5, 6];               // ❌ ERROR: can't re-assign const

const car = { brand: "BMW" };
car.brand = "Audi";            // ✅ allowed
console.log("10. const car =", car);
// car = {};                   // ❌ ERROR

// Want it FULLY locked? use Object.freeze
const frozen = Object.freeze({ city: "Hyd" });
frozen.city = "Delhi";         // ignored
console.log("10. frozen =", frozen); // { city: 'Hyd' }


// ---------------------------------------------------------------------
// 11. COPY BY VALUE vs COPY BY REFERENCE
// ---------------------------------------------------------------------
// Primitive -> a COPY of the value is made (independent)
let p1 = 10;
let p2 = p1;
p2 = 20;
console.log("11. p1 =", p1, "p2 =", p2); // 10 20  (p1 not affected)

// Object -> both names point to SAME object in memory
let o1 = { score: 10 };
let o2 = o1;
o2.score = 99;
console.log("11. o1.score =", o1.score); // 99  (o1 also changed!)

// make a real (shallow) copy with spread  ...
let o3 = { ...o1 };
o3.score = 1;
console.log("11. o1.score =", o1.score, "o3.score =", o3.score); // 99 1


// ---------------------------------------------------------------------
// 12. DYNAMIC TYPING  (same variable can hold any type)
// ---------------------------------------------------------------------
// C++:  int x = 5;  x = "hi";  ❌ error
// JS :  type is decided at RUN time, can change
let anything = 5;
console.log("12.", typeof anything); // number
anything = "now string";
console.log("12.", typeof anything); // string
anything = true;
console.log("12.", typeof anything); // boolean


// ---------------------------------------------------------------------
// 13. TYPE CONVERSION
// ---------------------------------------------------------------------
// Implicit (JS does it automatically = "coercion")
console.log("13.", "5" + 2);   // "52"  -> + with string joins
console.log("13.", "5" - 2);   // 3     -> - converts to number
console.log("13.", "5" * "2"); // 10
console.log("13.", true + 1);  // 2     -> true = 1

// Explicit (YOU do it)
console.log("13.", Number("42"));    // 42
console.log("13.", String(42));      // "42"
console.log("13.", Boolean(0));      // false
console.log("13.", parseInt("12px")); // 12


// ---------------------------------------------------------------------
// 14. TRUTHY & FALSY
// ---------------------------------------------------------------------
// FALSY values (behave like false in if):
//   false, 0, -0, 0n, "" (empty string), null, undefined, NaN
// EVERYTHING else is TRUTHY  (even "0", "false", [], {})

if ("") console.log("never prints");
if ("hello") console.log("14. 'hello' is truthy");
if ([]) console.log("14. [] is truthy (surprise!)");


// ---------------------------------------------------------------------
// 15. == vs ===
// ---------------------------------------------------------------------
// ==  -> compares VALUE only (converts types first)  ⚠️ avoid
// === -> compares VALUE + TYPE  ✅ always use this
console.log("15.", 5 == "5");   // true
console.log("15.", 5 === "5");  // false
console.log("15.", null == undefined);  // true
console.log("15.", null === undefined); // false


// ---------------------------------------------------------------------
// 16. NAMING RULES FOR VARIABLES
// ---------------------------------------------------------------------
// ✅ letters, digits, _ and $       ->  let user_1, $price, _temp
// ❌ can't START with a digit       ->  let 1user   (error)
// ❌ no spaces or -                 ->  let my name, let my-name (error)
// ❌ no reserved words              ->  let let, let if, let var (error)
// ⚠️ case sensitive                ->  age and Age are different
// 👍 style: camelCase for variables ->  let firstName
//           UPPER_CASE for fixed constants -> const MAX_SIZE = 100

let firstName = "Ganesh";
const MAX_SIZE = 100;
console.log("16.", firstName, MAX_SIZE);


// =====================================================================
//  SUMMARY (remember these 6 lines)
//  1. Variable = named box for a value.
//  2. const by default, let if it changes, never var.
//  3. 7 primitives: number, string, boolean, undefined, null, bigint, symbol.
//  4. Everything else is an object (arrays, functions too).
//  5. Primitives = immutable & copied by value; objects = mutable & copied by reference.
//  6. Use === not ==, and check types with typeof.
// =====================================================================
