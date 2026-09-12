// Shared course/lesson content for AcroEduVos.
//
// Every video lesson links to a real, free, publicly available course video
// (mostly from the freeCodeCamp.org YouTube channel) and pairs it with
// original written notes covering that lesson's specific topic, so a
// student can learn from the video, the notes, or both.

export type LessonType = "video" | "quiz" | "exercise"

export interface Lesson {
  id: string
  title: string
  duration: string
  type: LessonType
  /** Markdown-ish notes: blank-line paragraphs, "- " bullets, "### " subheads, ```code blocks```, **bold**, `inline code`. */
  notes: string
}

export interface Module {
  title: string
  lessons: Lesson[]
}

export interface VideoSource {
  title: string
  creator: string
  youtubeId: string
}

export interface Course {
  id: string
  title: string
  category: string
  level: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  students: number
  rating: number
  instructor: string
  image: string
  description: string
  overview: string
  prerequisites: string[]
  whatYouWillLearn: string[]
  /** The free full-length video this course's video lessons are drawn from. */
  video: VideoSource
  modules: Module[]
  certificationRequirements: string[]
}

export const courses: Course[] = [
  {
    id: "1",
    title: "C Programming Fundamentals",
    category: "Programming",
    level: "Beginner",
    duration: "8 hours",
    students: 3450,
    rating: 4.8,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=C+Programming",
    description: "Master the fundamentals of C programming language with hands-on projects and exercises.",
    overview: `This course covers all the fundamental concepts of C programming: syntax, memory, and how a computer actually executes your code. You'll write real C programs, understand pointers and memory management, and practice with quizzes and coding exercises after every module.

By the end, you'll be comfortable reading and writing C, and ready to move on to C++ or systems-level topics.`,
    prerequisites: [
      "Basic understanding of computer operations",
      "No prior programming experience required",
      "A computer with a C compiler installed (e.g. gcc), or an online compiler",
    ],
    whatYouWillLearn: [
      "Understand C syntax and programming constructs",
      "Work with variables, data types, and operators",
      "Implement control structures like loops and conditionals",
      "Create and use functions effectively",
      "Work with arrays, strings, and pointers",
      "Understand memory management in C",
      "Implement basic file I/O",
    ],
    video: { title: "C Programming Full Course", creator: "freeCodeCamp.org", youtubeId: "xND0t1pr3KY" },
    modules: [
      {
        title: "Getting Started with C",
        lessons: [
          {
            id: "c-intro",
            title: "Introduction to C & How Programs Run",
            duration: "15 min",
            type: "video",
            notes: `C is a compiled, low-level language: your source code (\`.c\` file) is translated by a **compiler** into machine code before it runs. This is different from an interpreted language like Python or JavaScript, where code runs line by line.

### Why learn C?
- It teaches you how memory, pointers, and the CPU actually work — knowledge that transfers to every other language.
- Most operating systems, databases, and language runtimes are written in C or C++.

### The compile-run cycle
- \`Write\` code → \`Compile\` (\`gcc program.c -o program\`) → \`Run\` (\`./program\`)
- A compiler error means your code doesn't follow C's grammar; a runtime error/crash means the program ran but did something invalid (like accessing bad memory).`,
          },
          {
            id: "c-setup",
            title: "Setting Up Your Development Environment",
            duration: "10 min",
            type: "video",
            notes: `You have two easy options to start writing C:

- **Online compiler** (no installation): use any browser-based C compiler, or AcroEduVos's built-in code editor under **IDE**, to write and run C instantly.
- **Local install**: on Windows install MinGW or use WSL; on macOS install Xcode Command Line Tools (\`xcode-select --install\`); on Linux install \`gcc\` via your package manager (\`sudo apt install build-essential\`).

Verify your install with:
\`\`\`
gcc --version
\`\`\`
If that prints a version number, you're ready to compile C code.`,
          },
          {
            id: "c-first-program",
            title: "Your First C Program",
            duration: "20 min",
            type: "video",
            notes: `Every C program needs a \`main\` function — that's where execution starts.

\`\`\`
#include <stdio.h>

int main() {
    printf("Hello, AcroEduVos!\\n");
    return 0;
}
\`\`\`

- \`#include <stdio.h>\` pulls in the Standard I/O library so you can use \`printf\`.
- \`int main()\` is the entry point; returning \`0\` tells the operating system the program succeeded.
- \`printf\` prints text; \`\\n\` is a newline character.

Compile and run it with \`gcc hello.c -o hello && ./hello\`.`,
          },
          {
            id: "c-module-1-quiz",
            title: "Module Quiz: C Basics",
            duration: "10 min",
            type: "quiz",
            notes: `Quick check before moving on. Head to the **Quizzes** section and take the "C Basics" quiz to confirm you understand: what a compiler does, how to set up your environment, and the structure of a minimal C program.`,
          },
        ],
      },
      {
        title: "Variables, Data Types & Operators",
        lessons: [
          {
            id: "c-variables",
            title: "Variables and Data Types",
            duration: "20 min",
            type: "video",
            notes: `A variable is a named piece of memory with a type that determines what it can store and how much space it uses.

### Core C types
- \`int\` — whole numbers (typically 4 bytes)
- \`float\` / \`double\` — decimal numbers (double has more precision)
- \`char\` — a single character, stored as its numeric ASCII code
- \`int arr[5]\` — a fixed-size array of 5 ints

\`\`\`
int age = 20;
float price = 19.99f;
char grade = 'A';
\`\`\`

C is **statically typed**: once you declare a variable's type, it can't change.`,
          },
          {
            id: "c-operators",
            title: "Operators and Expressions",
            duration: "20 min",
            type: "video",
            notes: `- **Arithmetic**: \`+ - * / %\` (\`%\` is remainder/modulo)
- **Comparison**: \`== != < > <= >=\` (each returns 0 or 1)
- **Logical**: \`&& || !\`
- **Assignment shorthand**: \`+= -= *= /=\`

### Watch out for integer division
\`\`\`
int a = 7 / 2;      // 3, not 3.5 — both operands are int
float b = 7 / 2.0;  // 3.5 — one operand is a float
\`\`\`
This is one of the most common beginner bugs in C.`,
          },
          {
            id: "c-var-exercise",
            title: "Coding Exercise: Working with Variables",
            duration: "30 min",
            type: "exercise",
            notes: `Practice time. In the **IDE**, write a program that:
1. Declares an \`int\` for age and a \`float\` for height.
2. Reads both from user input with \`scanf\`.
3. Prints a sentence combining both values using \`printf\`.

This exercises variable declaration, type-appropriate format specifiers (\`%d\` for int, \`%f\` for float), and basic I/O.`,
          },
          {
            id: "c-module-2-quiz",
            title: "Module Quiz: Variables & Operators",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Variables & Operators" quiz to confirm you can pick the right type for a value and predict the result of arithmetic and comparison expressions.`,
          },
        ],
      },
      {
        title: "Control Structures",
        lessons: [
          {
            id: "c-conditionals",
            title: "Conditional Statements",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
if (score >= 90) {
    printf("Grade A\\n");
} else if (score >= 75) {
    printf("Grade B\\n");
} else {
    printf("Grade C\\n");
}
\`\`\`

- Conditions are evaluated top to bottom; the first true branch runs and the rest are skipped.
- In C, any non-zero value is "truthy" and \`0\` is "falsy" — there's no dedicated boolean type in classic C (C99+ has \`<stdbool.h>\`).`,
          },
          {
            id: "c-loops",
            title: "Loops in C",
            duration: "20 min",
            type: "video",
            notes: `### \`for\` — when you know how many times to repeat
\`\`\`
for (int i = 0; i < 5; i++) {
    printf("%d\\n", i);
}
\`\`\`

### \`while\` — when you repeat until a condition changes
\`\`\`
int n = 5;
while (n > 0) {
    printf("%d\\n", n);
    n--;
}
\`\`\`

### \`do...while\` — runs the body at least once
\`\`\`
int input;
do {
    printf("Enter a positive number: ");
    scanf("%d", &input);
} while (input <= 0);
\`\`\``,
          },
          {
            id: "c-switch",
            title: "Switch Statements",
            duration: "15 min",
            type: "video",
            notes: `\`switch\` is a cleaner alternative to a long \`if/else if\` chain when comparing one variable against several exact values.

\`\`\`
switch (day) {
    case 1: printf("Monday"); break;
    case 2: printf("Tuesday"); break;
    default: printf("Another day");
}
\`\`\`

Don't forget \`break;\` — without it, execution "falls through" into the next case, which is a classic C bug.`,
          },
          {
            id: "c-control-exercise",
            title: "Coding Exercise: Control Structures",
            duration: "30 min",
            type: "exercise",
            notes: `Write a program that prints the first 20 numbers of the FizzBuzz sequence: for multiples of 3 print "Fizz", multiples of 5 print "Buzz", multiples of both print "FizzBuzz", otherwise print the number. This combines loops, conditionals, and the modulo operator.`,
          },
          {
            id: "c-module-3-quiz",
            title: "Module Quiz: Control Flow",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Control Flow" quiz covering \`if/else\`, loops, and \`switch\`.`,
          },
        ],
      },
      {
        title: "Functions, Arrays & Pointers",
        lessons: [
          {
            id: "c-functions",
            title: "Creating Functions",
            duration: "25 min",
            type: "video",
            notes: `A function groups reusable logic behind a name.

\`\`\`
int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(3, 4);
    printf("%d\\n", result);
    return 0;
}
\`\`\`

Functions must be declared (or defined) before they're used, which is why C files often start with function **prototypes** like \`int add(int a, int b);\`.`,
          },
          {
            id: "c-arrays-strings",
            title: "Arrays and Strings",
            duration: "25 min",
            type: "video",
            notes: `An array is a fixed-size block of memory holding elements of the same type.

\`\`\`
int scores[3] = {90, 85, 78};
printf("%d\\n", scores[0]); // 90
\`\`\`

A **string** in C is just an array of \`char\` ending in a null terminator \`'\\0'\`:
\`\`\`
char name[] = "AcroEduVos"; // 11 bytes: 10 letters + '\\0'
\`\`\`
Arrays don't know their own length — you must track it separately (a variable, or the null terminator for strings).`,
          },
          {
            id: "c-pointers",
            title: "Pointers Introduction",
            duration: "25 min",
            type: "video",
            notes: `A pointer stores a memory address rather than a value directly.

\`\`\`
int x = 10;
int *p = &x;   // p holds the address of x
printf("%d\\n", *p); // dereference: prints 10
*p = 20;       // changes x through the pointer
\`\`\`

- \`&\` = "address of"
- \`*\` (in a declaration) = "pointer to"; (in an expression) = "dereference"

Pointers are how C passes large data efficiently and how arrays and function arguments work under the hood.`,
          },
          {
            id: "c-func-exercise",
            title: "Coding Exercise: Functions & Arrays",
            duration: "40 min",
            type: "exercise",
            notes: `Write a function \`int maxOfArray(int arr[], int size)\` that returns the largest value in an array, then call it from \`main\` on a hardcoded array of at least 6 numbers.`,
          },
          {
            id: "c-module-4-quiz",
            title: "Module Quiz: Functions & Pointers",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "Functions & Pointers" quiz — this is the topic most C beginners need to revisit, so don't skip it.`,
          },
        ],
      },
      {
        title: "Certification Project",
        lessons: [
          {
            id: "c-final-overview",
            title: "Final Project Overview",
            duration: "10 min",
            type: "video",
            notes: `For your certification project, you'll build a simple **student grade manager**: store an array of student names and scores, compute the class average, and print the highest and lowest scorer. It combines everything from this course — arrays, functions, loops, and conditionals.`,
          },
          {
            id: "c-final-submit",
            title: "Final Project Submission",
            duration: "90 min",
            type: "exercise",
            notes: `Build the grade manager in the IDE and submit it under **Submissions**. Requirements:
- Store at least 5 students (name + score) using arrays.
- A function to compute the average.
- A function to find the max and min.
- Clear \`printf\` output summarizing the results.`,
          },
          {
            id: "c-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `The certification exam covers every module in this course. Score at least 75% to earn your **C Programming** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },

  {
    id: "2",
    title: "C++ Advanced Concepts",
    category: "Programming",
    level: "Intermediate",
    duration: "10 hours",
    students: 2130,
    rating: 4.7,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=C%2B%2B+Programming",
    description: "Take your C++ skills to the next level with object-oriented programming and STL.",
    overview: `This course assumes you already know basic programming (ideally C) and takes you into C++: object-oriented programming, the Standard Template Library (STL), templates, and memory management with modern C++ features.

You'll leave able to design classes, use STL containers effectively, and understand how C++ manages memory beyond raw pointers.`,
    prerequisites: [
      "Basic programming knowledge (variables, loops, functions) — C Programming Fundamentals or equivalent",
      "A C++ compiler (g++) or an online C++ compiler",
    ],
    whatYouWillLearn: [
      "Move from C to C++ syntax and I/O streams",
      "Design classes with constructors, destructors, and encapsulation",
      "Use inheritance and polymorphism",
      "Work with STL containers like vector and string",
      "Use templates for generic code",
      "Manage memory with pointers, references, and smart pointers",
      "Handle errors with exceptions",
    ],
    video: { title: "C++ Full Course for free", creator: "freeCodeCamp.org", youtubeId: "-TkoO8Z07hI" },
    modules: [
      {
        title: "C++ Foundations",
        lessons: [
          {
            id: "cpp-from-c",
            title: "From C to C++",
            duration: "15 min",
            type: "video",
            notes: `C++ is a superset of C with object-oriented features added on top. Most valid C code compiles as C++, but C++ adds: classes, references, function overloading, the STL, and stronger type checking.

File extension is typically \`.cpp\`, and you compile with \`g++\` instead of \`gcc\`.`,
          },
          {
            id: "cpp-first-program",
            title: "Your First C++ Program & I/O Streams",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
#include <iostream>
using namespace std;

int main() {
    string name;
    cout << "Enter your name: ";
    cin >> name;
    cout << "Hello, " << name << "!" << endl;
    return 0;
}
\`\`\`

- \`cout <<\` sends output to the console (replaces \`printf\`).
- \`cin >>\` reads input (replaces \`scanf\`).
- \`std::string\` is a real string type — no manual null terminators like in C.`,
          },
          {
            id: "cpp-module-1-quiz",
            title: "Module Quiz: C++ Basics",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "C++ Basics" quiz on streams, \`string\`, and the differences from C.`,
          },
        ],
      },
      {
        title: "Object-Oriented Programming",
        lessons: [
          {
            id: "cpp-classes",
            title: "Classes & Objects",
            duration: "25 min",
            type: "video",
            notes: `A class bundles data (fields) and behavior (methods) together.

\`\`\`
class Student {
  public:
    string name;
    int score;

    void display() {
        cout << name << ": " << score << endl;
    }
};

Student s;
s.name = "Aditi";
s.score = 92;
s.display();
\`\`\`

\`public\`/\`private\` control access — \`private\` members can only be used inside the class, which supports **encapsulation** (hiding internal details).`,
          },
          {
            id: "cpp-constructors",
            title: "Constructors & Destructors",
            duration: "20 min",
            type: "video",
            notes: `A constructor runs automatically when an object is created; a destructor runs when it's destroyed.

\`\`\`
class Student {
  public:
    string name;
    Student(string n) { name = n; }   // constructor
    ~Student() { cout << "Destroyed\\n"; } // destructor
};

Student s("Aditi"); // constructor runs here
\`\`\`

Constructors are ideal for guaranteeing an object always starts in a valid state.`,
          },
          {
            id: "cpp-inheritance",
            title: "Inheritance",
            duration: "20 min",
            type: "video",
            notes: `Inheritance lets one class reuse and extend another.

\`\`\`
class Person {
  public:
    string name;
};

class Student : public Person {
  public:
    int rollNumber;
};

Student s;
s.name = "Aditi";      // inherited from Person
s.rollNumber = 12;
\`\`\`

\`Student\` "is-a" \`Person\`, plus its own extra fields.`,
          },
          {
            id: "cpp-polymorphism",
            title: "Polymorphism",
            duration: "20 min",
            type: "video",
            notes: `Polymorphism lets code work with objects of different derived classes through a common base-class interface, using \`virtual\` functions.

\`\`\`
class Shape {
  public:
    virtual double area() { return 0; }
};

class Circle : public Shape {
  public:
    double radius;
    double area() override { return 3.14159 * radius * radius; }
};

Shape* s = new Circle{5};
cout << s->area(); // calls Circle's area(), not Shape's
\`\`\`

Without \`virtual\`, the base class version would run instead — this is a common source of confusion.`,
          },
          {
            id: "cpp-oop-exercise",
            title: "Coding Exercise: Build a Class Hierarchy",
            duration: "45 min",
            type: "exercise",
            notes: `Model a small \`Animal\` hierarchy: a base class \`Animal\` with a virtual \`speak()\` method, and derived classes \`Dog\` and \`Cat\` that override it. Create an array of \`Animal*\` pointing to a mix of dogs and cats, and call \`speak()\` on each to see polymorphism in action.`,
          },
          {
            id: "cpp-module-2-quiz",
            title: "Module Quiz: OOP in C++",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "OOP in C++" quiz covering classes, inheritance, and polymorphism.`,
          },
        ],
      },
      {
        title: "STL & Templates",
        lessons: [
          {
            id: "cpp-vectors",
            title: "Vectors & Strings",
            duration: "20 min",
            type: "video",
            notes: `\`std::vector\` is a dynamic (resizable) array — almost always preferred over a raw C-style array.

\`\`\`
#include <vector>
vector<int> nums = {1, 2, 3};
nums.push_back(4);       // {1, 2, 3, 4}
cout << nums.size();     // 4
for (int n : nums) cout << n << " ";
\`\`\`

\`std::string\` similarly wraps character-array management for you (concatenation with \`+\`, \`.length()\`, \`.substr()\`, etc.).`,
          },
          {
            id: "cpp-templates",
            title: "Templates Basics",
            duration: "20 min",
            type: "video",
            notes: `Templates let you write one function or class that works with any type.

\`\`\`
template <typename T>
T maxVal(T a, T b) {
    return (a > b) ? a : b;
}

maxVal(3, 7);       // works with int
maxVal(3.5, 2.1);   // and with double
\`\`\`

The compiler generates a specialized version for each type you actually use — this is why \`vector<int>\` and \`vector<string>\` both work from the same template.`,
          },
          {
            id: "cpp-stl-algorithms",
            title: "STL Algorithms",
            duration: "20 min",
            type: "video",
            notes: `The \`<algorithm>\` header gives you ready-made, well-tested operations on containers.

\`\`\`
#include <algorithm>
vector<int> nums = {5, 2, 8, 1};
sort(nums.begin(), nums.end());          // {1, 2, 5, 8}
auto it = find(nums.begin(), nums.end(), 8);
\`\`\`

Prefer STL algorithms over hand-written loops when one exists — they're correct, tested, and communicate intent clearly.`,
          },
          {
            id: "cpp-stl-exercise",
            title: "Coding Exercise: Working with the STL",
            duration: "40 min",
            type: "exercise",
            notes: `Read a list of numbers into a \`vector<int>\`, sort it, remove duplicates (\`std::unique\`), and print the result. This combines vectors with two common STL algorithms.`,
          },
          {
            id: "cpp-module-3-quiz",
            title: "Module Quiz: STL & Templates",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "STL & Templates" quiz.`,
          },
        ],
      },
      {
        title: "Memory, Exceptions & Certification",
        lessons: [
          {
            id: "cpp-references-pointers",
            title: "Pointers & References",
            duration: "20 min",
            type: "video",
            notes: `A reference is an alias for an existing variable — unlike a pointer, it can't be null and can't be reassigned.

\`\`\`
void increment(int &x) { x++; } // reference parameter
int a = 5;
increment(a);
cout << a; // 6
\`\`\`

Use references for "pass by reference without the pointer syntax"; use pointers when you need nullability or need to reassign what's pointed to.`,
          },
          {
            id: "cpp-smart-pointers",
            title: "Dynamic Memory & Smart Pointers",
            duration: "25 min",
            type: "video",
            notes: `Raw \`new\`/\`delete\` is error-prone (forgetting \`delete\` leaks memory). Modern C++ prefers **smart pointers**, which free memory automatically.

\`\`\`
#include <memory>
unique_ptr<Student> s = make_unique<Student>("Aditi");
// no need to call delete — memory is freed automatically
\`\`\`

\`unique_ptr\` owns an object exclusively; \`shared_ptr\` allows multiple owners with reference counting.`,
          },
          {
            id: "cpp-exceptions",
            title: "Exception Handling",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
try {
    if (score < 0) throw invalid_argument("Score cannot be negative");
    cout << "Valid score: " << score;
} catch (const invalid_argument &e) {
    cout << "Error: " << e.what();
}
\`\`\`

Exceptions separate error-handling code from the normal logic path, and let an error be caught far from where it was thrown.`,
          },
          {
            id: "cpp-final-project",
            title: "Final Project Submission",
            duration: "90 min",
            type: "exercise",
            notes: `Build a small **Library Management** console app: a \`Book\` class, a \`Library\` class holding a \`vector<Book>\`, methods to add/search/remove books, and exception handling for invalid input. Submit under **Submissions**.`,
          },
          {
            id: "cpp-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `Covers OOP, STL, templates, and memory management. Score at least 75% to earn your **C++ Advanced** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },

  {
    id: "3",
    title: "Java Development",
    category: "Programming",
    level: "Beginner",
    duration: "9 hours",
    students: 4210,
    rating: 4.9,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=Java+Development",
    description: "Learn Java programming from scratch and build cross-platform applications.",
    overview: `This course teaches Java from zero, covering the JVM ecosystem, object-oriented programming, and the collections framework — the exact foundation you need before Spring Boot, Android, or backend development in Java.

You'll practice with quizzes and coding exercises throughout, finishing with a small object-oriented project.`,
    prerequisites: ["No prior programming experience required", "A computer with Java (JDK 17+) installed, or an online Java compiler"],
    whatYouWillLearn: [
      "Understand the JVM, JDK, and JRE",
      "Write Java syntax: variables, operators, control flow",
      "Design classes and objects (OOP)",
      "Use inheritance, interfaces, and abstraction",
      "Handle exceptions properly",
      "Work with arrays and the Collections framework (ArrayList, HashMap)",
    ],
    video: {
      title: "Java Programming for Beginners – Full Course",
      creator: "Farhan Hasin Chowdhury / freeCodeCamp.org",
      youtubeId: "A74TOX803D0",
    },
    modules: [
      {
        title: "Java Basics",
        lessons: [
          {
            id: "java-jvm",
            title: "Understanding JDK, JRE & JVM",
            duration: "15 min",
            type: "video",
            notes: `- **JDK** (Java Development Kit) — tools to write and compile Java (includes the compiler, \`javac\`).
- **JRE** (Java Runtime Environment) — what's needed to run compiled Java programs.
- **JVM** (Java Virtual Machine) — actually executes the compiled bytecode, one JVM implementation per platform.

This is why Java is "write once, run anywhere": your \`.java\` file compiles to platform-independent **bytecode** (\`.class\`), and any machine with a JVM can run it.`,
          },
          {
            id: "java-first-program",
            title: "Your First Java Program",
            duration: "15 min",
            type: "video",
            notes: `\`\`\`
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, AcroEduVos!");
    }
}
\`\`\`

- The class name must match the filename (\`Main.java\`).
- \`public static void main(String[] args)\` is the fixed entry-point signature the JVM looks for.
- Compile with \`javac Main.java\`, run with \`java Main\`.`,
          },
          {
            id: "java-variables",
            title: "Variables & Data Types",
            duration: "20 min",
            type: "video",
            notes: `Java has 8 primitive types, the ones you'll use most being:
- \`int\` — whole numbers
- \`double\` — decimal numbers
- \`boolean\` — \`true\`/\`false\`
- \`char\` — a single character

\`\`\`
int age = 20;
double price = 19.99;
boolean isEnrolled = true;
String name = "Aditi"; // String is an object, not a primitive
\`\`\`

Java is statically typed, like C/C++: a variable's type is fixed once declared.`,
          },
          {
            id: "java-module-1-quiz",
            title: "Module Quiz: Java Basics",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Java Basics" quiz on the JVM ecosystem and variable types.`,
          },
        ],
      },
      {
        title: "Control Flow & Introduction to OOP",
        lessons: [
          {
            id: "java-control-flow",
            title: "Operators, Conditionals & Loops",
            duration: "25 min",
            type: "video",
            notes: `Java's control flow is nearly identical to C/C++:

\`\`\`
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) {
        System.out.println(i + " is even");
    } else {
        System.out.println(i + " is odd");
    }
}
\`\`\`

Also available: \`while\`, \`do...while\`, and \`switch\`. The main difference from C is that Java's \`switch\` can also work on \`String\` values, not just numbers.`,
          },
          {
            id: "java-classes-objects",
            title: "Classes & Objects",
            duration: "25 min",
            type: "video",
            notes: `Java is fully object-oriented — even \`main\` lives inside a class.

\`\`\`
public class Student {
    String name;
    int score;

    void display() {
        System.out.println(name + ": " + score);
    }
}

Student s = new Student();
s.name = "Aditi";
s.score = 92;
s.display();
\`\`\`

\`new Student()\` allocates the object on the heap and returns a reference to it, stored in \`s\`.`,
          },
          {
            id: "java-oop-exercise",
            title: "Coding Exercise: Model a Class",
            duration: "40 min",
            type: "exercise",
            notes: `Create a \`BankAccount\` class with fields \`owner\` and \`balance\`, and methods \`deposit(double amount)\` and \`withdraw(double amount)\` that update the balance (and reject a withdrawal that would go negative). Test it from \`main\`.`,
          },
          {
            id: "java-module-2-quiz",
            title: "Module Quiz: Control Flow & Classes",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Control Flow & Classes" quiz.`,
          },
        ],
      },
      {
        title: "OOP Deep Dive",
        lessons: [
          {
            id: "java-inheritance",
            title: "Inheritance & Polymorphism",
            duration: "25 min",
            type: "video",
            notes: `\`\`\`
class Animal {
    void speak() { System.out.println("..."); }
}

class Dog extends Animal {
    @Override
    void speak() { System.out.println("Woof!"); }
}

Animal a = new Dog();
a.speak(); // "Woof!" — polymorphism in action
\`\`\`

\`extends\` sets up inheritance; \`@Override\` marks a method as intentionally replacing the parent's version (and lets the compiler catch typos).`,
          },
          {
            id: "java-interfaces",
            title: "Interfaces & Abstraction",
            duration: "20 min",
            type: "video",
            notes: `An interface defines a contract — a set of methods a class promises to implement, without saying how.

\`\`\`
interface Payable {
    double calculatePay();
}

class Employee implements Payable {
    double hours, rate;
    public double calculatePay() { return hours * rate; }
}
\`\`\`

Interfaces let unrelated classes share a common capability (e.g. many different shapes could all \`implement Drawable\`).`,
          },
          {
            id: "java-exceptions",
            title: "Exception Handling",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
try {
    int result = 10 / divisor;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero: " + e.getMessage());
} finally {
    System.out.println("Cleanup runs no matter what");
}
\`\`\`

Java distinguishes **checked exceptions** (must be declared or caught, e.g. \`IOException\`) from **unchecked** ones (like \`ArithmeticException\`, which extend \`RuntimeException\`).`,
          },
          {
            id: "java-oop2-exercise",
            title: "Coding Exercise: Interfaces in Practice",
            duration: "40 min",
            type: "exercise",
            notes: `Define a \`Shape\` interface with an \`area()\` method, then implement it in \`Circle\` and \`Rectangle\` classes. Store several shapes in an array of type \`Shape\` and print each one's area — this is polymorphism through an interface rather than inheritance.`,
          },
          {
            id: "java-module-3-quiz",
            title: "Module Quiz: OOP Deep Dive",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "OOP Deep Dive" quiz covering inheritance, interfaces, and exceptions.`,
          },
        ],
      },
      {
        title: "Collections & Certification",
        lessons: [
          {
            id: "java-arrays-arraylist",
            title: "Arrays & ArrayList",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
int[] scores = {90, 85, 78}; // fixed-size array

ArrayList<String> names = new ArrayList<>();
names.add("Aditi");
names.add("Rahul");
names.remove("Rahul");
System.out.println(names.size()); // 1
\`\`\`

\`ArrayList\` is a resizable list — prefer it over a plain array whenever the number of elements can change.`,
          },
          {
            id: "java-collections",
            title: "Collections Framework: HashMap & Beyond",
            duration: "20 min",
            type: "video",
            notes: `\`HashMap<K, V>\` stores key-value pairs for fast lookup:

\`\`\`
HashMap<String, Integer> scores = new HashMap<>();
scores.put("Aditi", 92);
scores.put("Rahul", 85);
System.out.println(scores.get("Aditi")); // 92
\`\`\`

Other common collections: \`HashSet\` (unique values, no order), \`LinkedList\` (efficient insert/remove at both ends).`,
          },
          {
            id: "java-final-project",
            title: "Final Project Submission",
            duration: "90 min",
            type: "exercise",
            notes: `Build a **Student Record System**: a \`Student\` class, and a manager class that keeps students in an \`ArrayList<Student>\`, supports adding a student, computing the class average, and finding a student by name using a \`HashMap<String, Student>\` for fast lookup. Submit under **Submissions**.`,
          },
          {
            id: "java-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `Covers the entire course. Score at least 75% to earn your **Java Development** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },

  {
    id: "4",
    title: "Web Development Bootcamp",
    category: "Web",
    level: "Beginner",
    duration: "14 hours",
    students: 5230,
    rating: 4.8,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=Web+Development",
    description: "Comprehensive course covering HTML, CSS, JavaScript, and modern frameworks.",
    overview: `This bootcamp takes you from a blank page to a complete, responsive, interactive website using HTML, CSS, and JavaScript — the three languages every web developer needs, before moving on to a framework like React.

Each module pairs a full free video with focused notes and a hands-on exercise so you actually build things, not just watch.`,
    prerequisites: ["No prior experience required", "A text editor (e.g. VS Code) and a modern web browser"],
    whatYouWillLearn: [
      "Structure a web page with semantic HTML",
      "Style pages with CSS: the box model, Flexbox, and Grid",
      "Build responsive layouts that work on mobile and desktop",
      "Add interactivity with JavaScript: the DOM and events",
      "Work with arrays and objects in JavaScript",
      "Use Git & GitHub to manage and share your code",
    ],
    video: { title: "HTML Full Course - Build a Website Tutorial", creator: "freeCodeCamp.org", youtubeId: "pQN-pnXPaVg" },
    modules: [
      {
        title: "HTML Foundations",
        lessons: [
          {
            id: "web-html-structure",
            title: "Structure of a Web Page",
            duration: "20 min",
            type: "video",
            notes: `Every HTML page has the same skeleton:

\`\`\`
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello, AcroEduVos!</h1>
    <p>This is my first web page.</p>
  </body>
</html>
\`\`\`

- \`<head>\` holds metadata (title, links to CSS) — nothing here is visible on the page.
- \`<body>\` holds everything the visitor actually sees.
- Tags nest inside each other and (almost always) need a matching closing tag.`,
          },
          {
            id: "web-html-text-links",
            title: "Text, Links & Images",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
<h1>Heading</h1>
<p>A paragraph of <strong>bold</strong> and <em>italic</em> text.</p>
<a href="https://example.com">A link</a>
<img src="logo.png" alt="AcroEduVos logo">
\`\`\`

- Headings \`<h1>\`–\`<h6>\` communicate document structure, not just size.
- Always give \`<img>\` an \`alt\` attribute — it's used by screen readers and shown if the image fails to load.`,
          },
          {
            id: "web-html-lists-forms",
            title: "Lists, Tables & Forms",
            duration: "25 min",
            type: "video",
            notes: `\`\`\`
<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>

<form>
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>
  <button type="submit">Subscribe</button>
</form>
\`\`\`

Forms collect user input; the \`name\` attribute is what gets sent to the server, and \`required\` gives free client-side validation.`,
          },
          {
            id: "web-module-1-quiz",
            title: "Module Quiz: HTML",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "HTML" quiz on page structure, tags, and forms.`,
          },
        ],
      },
      {
        title: "CSS Styling",
        lessons: [
          {
            id: "web-css-box-model",
            title: "Selectors & the Box Model",
            duration: "25 min",
            type: "video",
            notes: `\`\`\`
p {
  color: #333;
  font-size: 16px;
}
.card {
  padding: 16px;
  margin: 8px;
  border: 1px solid #ddd;
}
\`\`\`

Every element is a box made of, from inside out: **content → padding → border → margin**. Understanding the box model explains why elements have the spacing they do.`,
          },
          {
            id: "web-css-flexbox",
            title: "Flexbox",
            duration: "25 min",
            type: "video",
            notes: `Flexbox arranges items in a single row or column and distributes space between them.

\`\`\`
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

- \`justify-content\` controls spacing along the main axis (horizontal by default).
- \`align-items\` controls alignment along the cross axis (vertical by default).
- Add \`gap: 16px;\` for spacing between items without manual margins.`,
          },
          {
            id: "web-css-grid-responsive",
            title: "Grid & Responsive Design",
            duration: "25 min",
            type: "video",
            notes: `CSS Grid is for two-dimensional layouts (rows AND columns):

\`\`\`
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
\`\`\`

Make it responsive with a media query:
\`\`\`
@media (max-width: 600px) {
  .gallery { grid-template-columns: 1fr; }
}
\`\`\`
This switches the gallery to a single column on small screens.`,
          },
          {
            id: "web-css-exercise",
            title: "Coding Exercise: Style a Card Layout",
            duration: "45 min",
            type: "exercise",
            notes: `Build a 3-column responsive card grid (image, title, description per card) using CSS Grid, with a media query that stacks the cards into one column below 600px width.`,
          },
          {
            id: "web-module-2-quiz",
            title: "Module Quiz: CSS",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "CSS" quiz on the box model, Flexbox, and Grid.`,
          },
        ],
      },
      {
        title: "JavaScript Essentials",
        lessons: [
          {
            id: "web-js-basics",
            title: "Variables & Functions",
            duration: "25 min",
            type: "video",
            notes: `\`\`\`
let name = "Aditi";       // reassignable
const pi = 3.14159;       // constant

function greet(name) {
  return \`Hello, \${name}!\`;
}
console.log(greet(name));
\`\`\`

Prefer \`const\` by default and \`let\` only when a variable needs to change; avoid \`var\` in new code (it has confusing scoping rules).`,
          },
          {
            id: "web-js-dom",
            title: "The DOM & Events",
            duration: "25 min",
            type: "video",
            notes: `The DOM (Document Object Model) is JavaScript's live representation of the page, which you can read and change.

\`\`\`
const button = document.querySelector("#subscribe");
button.addEventListener("click", () => {
  document.querySelector("#message").textContent = "Thanks for subscribing!";
});
\`\`\`

\`querySelector\` finds an element with a CSS-style selector; \`addEventListener\` runs code in response to user actions like clicks.`,
          },
          {
            id: "web-js-arrays-objects",
            title: "Arrays & Objects",
            duration: "25 min",
            type: "video",
            notes: `\`\`\`
const students = [
  { name: "Aditi", score: 92 },
  { name: "Rahul", score: 85 },
];

const names = students.map(s => s.name);
const topStudents = students.filter(s => s.score >= 90);
\`\`\`

\`.map()\` transforms each item into something new; \`.filter()\` keeps only items matching a condition. These are the two array methods you'll use constantly in real projects.`,
          },
          {
            id: "web-js-exercise",
            title: "Coding Exercise: Interactive To-Do List",
            duration: "60 min",
            type: "exercise",
            notes: `Build a to-do list: an input + "Add" button that appends a new \`<li>\` to a list, and a click handler on each item that toggles a "done" (strikethrough) style. This exercises the DOM, events, and array-like manipulation of the page.`,
          },
          {
            id: "web-module-3-quiz",
            title: "Module Quiz: JavaScript",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "JavaScript" quiz on variables, the DOM, events, and array methods.`,
          },
        ],
      },
      {
        title: "Bringing It Together & Certification",
        lessons: [
          {
            id: "web-git-github",
            title: "Git & GitHub Basics",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
\`\`\`

Git tracks changes to your code over time; GitHub hosts your repository online so you can share it, back it up, and add it to your portfolio — every project in this bootcamp is worth pushing to your own GitHub.`,
          },
          {
            id: "web-final-project",
            title: "Final Project Submission",
            duration: "120 min",
            type: "exercise",
            notes: `Build a **personal portfolio landing page**: a hero section, an "About" section, a responsive grid of 3 projects (using Grid or Flexbox), and a contact form — all styled with CSS and with at least one JavaScript interaction (e.g. a mobile nav toggle). Push it to GitHub and submit the repo link under **Submissions**.`,
          },
          {
            id: "web-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `Covers HTML, CSS, and JavaScript. Score at least 75% to earn your **Web Development** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },

  {
    id: "5",
    title: "Cyber Security Essentials",
    category: "Security",
    level: "Intermediate",
    duration: "10 hours",
    students: 2870,
    rating: 4.9,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=Cyber+Security",
    description: "Learn essential cybersecurity concepts, tools, and best practices.",
    overview: `This course introduces the core mindset and tools of cybersecurity: how attackers think, how networks and systems get scanned and attacked, and how defenders detect and respond. You'll practice with real tools like Nmap and Wireshark in a lab environment.

**Ethical use only**: everything here is for authorized security testing (your own systems, labs, or engagements with written permission) — never against systems you don't own or have explicit permission to test.`,
    prerequisites: [
      "Basic understanding of computers and networks",
      "Comfort with using a command line",
      "A virtual machine (e.g. Kali Linux) for hands-on labs is recommended",
    ],
    whatYouWillLearn: [
      "Understand the CIA triad and common threat models",
      "Core networking concepts relevant to security",
      "Reconnaissance and scanning with tools like Nmap",
      "Common web vulnerabilities from the OWASP Top 10",
      "Traffic analysis with Wireshark",
      "Basic incident response steps",
    ],
    video: {
      title: "Hands-On Cybersecurity and Ethical Hacking – Full Course",
      creator: "Sunny Dimalu / freeCodeCamp.org",
      youtubeId: "ug8W0sFiVJo",
    },
    modules: [
      {
        title: "Security Foundations",
        lessons: [
          {
            id: "sec-cia-triad",
            title: "The CIA Triad & Threat Landscape",
            duration: "20 min",
            type: "video",
            notes: `Security is usually framed around three goals — the **CIA triad**:
- **Confidentiality** — only authorized people can see data
- **Integrity** — data isn't tampered with, undetected
- **Availability** — systems stay usable when needed

An attack usually threatens one of these: stealing data (confidentiality), altering records (integrity), or a DoS attack (availability). Every control you learn about maps back to defending one of these three.`,
          },
          {
            id: "sec-networking",
            title: "Networking Basics for Security",
            duration: "25 min",
            type: "video",
            notes: `- **IP address** — identifies a device on a network.
- **Port** — identifies a specific service on that device (e.g. 80/443 for web, 22 for SSH).
- **TCP** — reliable, connection-based (handshake first); **UDP** — fast, no guarantee of delivery.
- **Firewall** — filters traffic in/out based on rules (allowed ports, IPs, protocols).

Most attacks and defenses (scanning, firewalls, VPNs) make sense once you understand which port and protocol they operate on.`,
          },
          {
            id: "sec-linux-kali",
            title: "Linux & Kali Basics",
            duration: "20 min",
            type: "video",
            notes: `Kali Linux is a Debian-based distribution that ships with security tools preinstalled (Nmap, Wireshark, Metasploit, and more).

Essential commands:
\`\`\`
ls -la          # list files, including hidden ones
cd /path        # change directory
sudo <command>  # run as administrator
man <command>   # read the manual for a command
\`\`\`
Comfort with the terminal is a prerequisite for almost every security tool.`,
          },
          {
            id: "sec-module-1-quiz",
            title: "Module Quiz: Security Foundations",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Security Foundations" quiz on the CIA triad and networking basics.`,
          },
        ],
      },
      {
        title: "Reconnaissance & Scanning",
        lessons: [
          {
            id: "sec-osint",
            title: "Footprinting & OSINT",
            duration: "20 min",
            type: "video",
            notes: `Before touching a target system, attackers (and pentesters) gather **open-source intelligence**: public information like domain WHOIS records, employee names on LinkedIn, exposed subdomains, and technology stacks revealed by job postings.

This is entirely passive — no packets sent to the target — and is usually the first phase of any authorized penetration test.`,
          },
          {
            id: "sec-nmap",
            title: "Scanning with Nmap",
            duration: "25 min",
            type: "video",
            notes: `Nmap discovers hosts and open ports on a network **you're authorized to scan**.

\`\`\`
nmap -sV 192.168.1.1        # scan a host, detect service versions
nmap -p 1-1000 192.168.1.0/24  # scan a range of ports across a subnet
\`\`\`

Open ports reveal what services are running, which is how you identify what might be vulnerable — always confirm you have written authorization before scanning any network you don't own.`,
          },
          {
            id: "sec-vuln-assessment",
            title: "Vulnerability Assessment",
            duration: "20 min",
            type: "video",
            notes: `Once you know what's running (from scanning), you check it against known vulnerabilities — e.g. an outdated Apache version with a published CVE (Common Vulnerabilities and Exposures).

Tools like OpenVAS or Nessus automate this by comparing detected software versions against vulnerability databases and producing a prioritized report.`,
          },
          {
            id: "sec-lab-exercise",
            title: "Lab Exercise: Scan Your Own Lab Machine",
            duration: "45 min",
            type: "exercise",
            notes: `In your own isolated lab (e.g. a local VM you control), run \`nmap -sV\` against it and record: which ports are open, what services/versions are exposed, and which of those you'd flag for a security review. Never point this at a system you don't own or lack written permission to test.`,
          },
          {
            id: "sec-module-2-quiz",
            title: "Module Quiz: Reconnaissance & Scanning",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Reconnaissance & Scanning" quiz.`,
          },
        ],
      },
      {
        title: "Exploitation & Defense",
        lessons: [
          {
            id: "sec-owasp",
            title: "Common Web Vulnerabilities (OWASP Top 10)",
            duration: "25 min",
            type: "video",
            notes: `A few of the most common issues from the OWASP Top 10:
- **Injection** (e.g. SQL injection) — untrusted input executed as code/query.
- **Broken authentication** — weak session or password handling.
- **Cross-Site Scripting (XSS)** — untrusted input rendered as HTML/JS in a browser.

The fix in every case is the same principle: **never trust user input** — validate, sanitize, and use parameterized queries / output encoding.`,
          },
          {
            id: "sec-password-attacks",
            title: "Password Attacks",
            duration: "20 min",
            type: "video",
            notes: `- **Brute force** — try every possible password.
- **Dictionary attack** — try a list of common/leaked passwords.
- **Credential stuffing** — try passwords leaked from other breaches.

Defenses: enforce strong password policies, rate-limit login attempts, use multi-factor authentication (MFA), and never store passwords in plaintext — use a slow hash like bcrypt.`,
          },
          {
            id: "sec-wireshark",
            title: "Traffic Analysis with Wireshark",
            duration: "25 min",
            type: "video",
            notes: `Wireshark captures and inspects network packets. In your own lab, you can:
- Filter traffic by protocol: \`http\`, \`dns\`, \`tcp.port == 443\`
- Follow a full TCP stream to see an entire conversation
- Spot unencrypted credentials being sent in plaintext (a common finding)

It's one of the most useful tools for both attackers analyzing a network and defenders investigating suspicious activity.`,
          },
          {
            id: "sec-defense-exercise",
            title: "Lab Exercise: Capture & Analyze Traffic",
            duration: "45 min",
            type: "exercise",
            notes: `In your lab, capture traffic while browsing an HTTP (not HTTPS) test site, then use Wireshark to find and extract any plaintext form data submitted. Write a short note on why HTTPS prevents this.`,
          },
          {
            id: "sec-module-3-quiz",
            title: "Module Quiz: Exploitation & Defense",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "Exploitation & Defense" quiz on OWASP Top 10, password attacks, and traffic analysis.`,
          },
        ],
      },
      {
        title: "Applied Security & Certification",
        lessons: [
          {
            id: "sec-hardening",
            title: "Securing a System: A Practical Checklist",
            duration: "20 min",
            type: "video",
            notes: `A baseline hardening checklist:
- Keep software and OS patched
- Disable unused services and ports
- Enforce strong, unique passwords + MFA
- Principle of least privilege — give accounts only the access they need
- Enable logging so you can investigate incidents after the fact`,
          },
          {
            id: "sec-incident-response",
            title: "Incident Response Basics",
            duration: "20 min",
            type: "video",
            notes: `A simple incident response cycle: **Prepare → Detect → Contain → Eradicate → Recover → Learn**.

The most commonly skipped step is the last one — a post-incident review that turns what happened into concrete fixes (patches, new alerts, policy changes) so the same incident doesn't repeat.`,
          },
          {
            id: "sec-final-project",
            title: "Final Project Submission",
            duration: "90 min",
            type: "exercise",
            notes: `Write a short **security assessment report** for a lab machine you control: list the open ports/services found via Nmap, any vulnerabilities identified, and a prioritized list of hardening recommendations. Submit under **Submissions**.`,
          },
          {
            id: "sec-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `Covers the entire course. Score at least 75% to earn your **Cyber Security Essentials** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },

  {
    id: "6",
    title: "Mobile App Development",
    category: "Development",
    level: "Intermediate",
    duration: "9 hours",
    students: 1980,
    rating: 4.7,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=App+Development",
    description: "Build native mobile applications for iOS and Android platforms.",
    overview: `This course teaches cross-platform mobile development with React Native and Expo — write one JavaScript/React codebase that runs on both iOS and Android.

If you already know basic JavaScript and React concepts, this course will get you building and running real mobile screens quickly.`,
    prerequisites: [
      "Basic JavaScript (variables, functions, arrays)",
      "Familiarity with React is helpful but not required",
      "Node.js installed, and the Expo Go app on your phone for testing",
    ],
    whatYouWillLearn: [
      "Set up a React Native project with Expo",
      "Build screens with core components (View, Text, Image)",
      "Style layouts with Flexbox for mobile",
      "Navigate between multiple screens",
      "Manage state and handle user input",
      "Fetch data from an API and display it",
    ],
    video: {
      title: "React Native Full Course for Beginners",
      creator: "Dave Gray / freeCodeCamp.org",
      youtubeId: "sm5Y7Vtuihg",
    },
    modules: [
      {
        title: "Mobile Dev Foundations",
        lessons: [
          {
            id: "mobile-native-vs-cross",
            title: "Native vs Cross-Platform Development",
            duration: "15 min",
            type: "video",
            notes: `- **Native** — separate codebases per platform (Swift/Kotlin) — best performance and platform access, more work to maintain two apps.
- **Cross-platform (React Native)** — one JavaScript/React codebase compiles to real native UI components on both iOS and Android.

React Native renders actual native views (not a webview), so apps look and feel native while sharing most of the code.`,
          },
          {
            id: "mobile-setup",
            title: "Setting Up React Native with Expo",
            duration: "15 min",
            type: "video",
            notes: `Expo is the easiest way to start a React Native project — no need to install Xcode or Android Studio to get going.

\`\`\`
npx create-expo-app my-app
cd my-app
npx expo start
\`\`\`

Scan the QR code that appears with the **Expo Go** app on your phone to instantly run your app on a real device.`,
          },
          {
            id: "mobile-first-screen",
            title: "Your First Mobile Screen",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, AcroEduVos!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold" },
});
\`\`\`

There's no HTML in React Native — \`View\` replaces \`<div>\` and \`Text\` replaces \`<p>\`/\`<span>\` (all text must be inside a \`<Text>\` component).`,
          },
          {
            id: "mobile-module-1-quiz",
            title: "Module Quiz: Mobile Dev Foundations",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Mobile Dev Foundations" quiz.`,
          },
        ],
      },
      {
        title: "Components, Styling & Navigation",
        lessons: [
          {
            id: "mobile-core-components",
            title: "Core Components",
            duration: "20 min",
            type: "video",
            notes: `The building blocks you'll use constantly:
- \`View\` — a container (like \`<div>\`)
- \`Text\` — displays text
- \`Image\` — displays an image
- \`ScrollView\` / \`FlatList\` — scrollable content (\`FlatList\` is optimized for long lists)
- \`TouchableOpacity\` / \`Pressable\` — tappable elements

\`FlatList\` renders only the items currently visible on screen, which is essential for performance with long lists.`,
          },
          {
            id: "mobile-flexbox",
            title: "Flexbox Layout for Mobile",
            duration: "20 min",
            type: "video",
            notes: `React Native uses Flexbox for layout by default (every \`View\` is \`display: flex\`), but the default direction is \`column\`, not \`row\` like on the web.

\`\`\`
const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between" },
});
\`\`\`

The same \`justifyContent\`/\`alignItems\` mental model from CSS Flexbox transfers directly.`,
          },
          {
            id: "mobile-navigation",
            title: "Navigation Between Screens",
            duration: "25 min",
            type: "video",
            notes: `React Navigation is the standard library for moving between screens.

\`\`\`
const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
\`\`\`

From inside a screen, \`navigation.navigate("Details")\` pushes a new screen onto the stack, with a native back gesture/button provided automatically.`,
          },
          {
            id: "mobile-components-exercise",
            title: "Coding Exercise: A Two-Screen App",
            duration: "45 min",
            type: "exercise",
            notes: `Build an app with a Home screen showing a \`FlatList\` of 5 items, and tapping an item navigates to a Details screen showing that item's name.`,
          },
          {
            id: "mobile-module-2-quiz",
            title: "Module Quiz: Components & Navigation",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "Components & Navigation" quiz.`,
          },
        ],
      },
      {
        title: "State & Data",
        lessons: [
          {
            id: "mobile-state",
            title: "State, Props & Handling Input",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
import { useState } from "react";
import { TextInput, Button, Text } from "react-native";

function NameForm() {
  const [name, setName] = useState("");
  return (
    <>
      <TextInput value={name} onChangeText={setName} placeholder="Your name" />
      <Text>Hello, {name}!</Text>
    </>
  );
}
\`\`\`

\`useState\` works exactly as it does in React for the web; \`TextInput\`'s \`onChangeText\` fires on every keystroke.`,
          },
          {
            id: "mobile-api",
            title: "Fetching Data from an API",
            duration: "25 min",
            type: "video",
            notes: `\`\`\`
useEffect(() => {
  fetch("https://api.example.com/students")
    .then(res => res.json())
    .then(data => setStudents(data));
}, []);
\`\`\`

\`useEffect\` with an empty dependency array \`[]\` runs once, right after the component mounts — the standard pattern for loading initial data.`,
          },
          {
            id: "mobile-data-exercise",
            title: "Coding Exercise: A Data-Driven List",
            duration: "45 min",
            type: "exercise",
            notes: `Fetch a public JSON API (e.g. a list of users or posts) and render the results in a \`FlatList\`, showing a loading indicator while the request is in flight.`,
          },
          {
            id: "mobile-module-3-quiz",
            title: "Module Quiz: State & Data",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "State & Data" quiz.`,
          },
        ],
      },
      {
        title: "Shipping an App & Certification",
        lessons: [
          {
            id: "mobile-local-storage",
            title: "Local Storage on Device",
            duration: "15 min",
            type: "video",
            notes: `\`AsyncStorage\` persists small amounts of data on the device between app launches (similar to \`localStorage\` on the web, but asynchronous):

\`\`\`
import AsyncStorage from "@react-native-async-storage/async-storage";
await AsyncStorage.setItem("username", "aditi");
const value = await AsyncStorage.getItem("username");
\`\`\`

Use it for lightweight things like a saved preference or login token — not for large datasets.`,
          },
          {
            id: "mobile-testing-device",
            title: "Testing on a Real Device",
            duration: "15 min",
            type: "video",
            notes: `With Expo, scanning the QR code from \`npx expo start\` in the **Expo Go** app runs your app live on your phone with hot-reload — every save updates the running app instantly, so you can test real touch interactions as you build.`,
          },
          {
            id: "mobile-final-project",
            title: "Final Project Submission",
            duration: "90 min",
            type: "exercise",
            notes: `Build a small **Notes app**: a list screen (FlatList) of notes stored with AsyncStorage, an "Add Note" screen reachable via navigation, and the ability to delete a note. Submit under **Submissions**.`,
          },
          {
            id: "mobile-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `Covers the entire course. Score at least 75% to earn your **Mobile App Development** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },

  {
    id: "7",
    title: "AI & Machine Learning",
    category: "AI",
    level: "Advanced",
    duration: "9 hours",
    students: 2640,
    rating: 4.8,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=AI+Development",
    description: "Dive into artificial intelligence and machine learning algorithms and applications.",
    overview: `This course covers the foundations of machine learning: how models learn from data, the difference between supervised and unsupervised learning, and how to build and evaluate models in Python.

You should be comfortable with Python before starting — if you're not, take Python for Data Science first.`,
    prerequisites: [
      "Working knowledge of Python (variables, functions, lists)",
      "Basic algebra and comfort reading formulas",
      "A Python environment with pandas/scikit-learn, or Google Colab (no install needed)",
    ],
    whatYouWillLearn: [
      "What machine learning is and when to use it",
      "The difference between supervised and unsupervised learning",
      "Build regression and classification models",
      "Evaluate models with accuracy, precision, recall, and more",
      "Understand clustering and the basics of neural networks",
      "Recognize and reduce overfitting",
    ],
    video: { title: "Machine Learning for Everybody – Full Course", creator: "Kylie Ying / freeCodeCamp.org", youtubeId: "i_LwzRVP7bg" },
    modules: [
      {
        title: "ML Foundations",
        lessons: [
          {
            id: "ml-what-is-ml",
            title: "What Is Machine Learning?",
            duration: "15 min",
            type: "video",
            notes: `Traditional programming: you write explicit rules, the computer applies them to data.

Machine learning: you give the computer data (and, for supervised learning, the correct answers), and it learns the rules itself — a **model** that can then make predictions on new, unseen data.

Example: instead of hand-coding rules to detect spam email, you train a model on thousands of labeled emails (spam/not spam) and let it learn the patterns.`,
          },
          {
            id: "ml-data-features",
            title: "Data & Features",
            duration: "20 min",
            type: "video",
            notes: `- A **feature** is an input variable used to make a prediction (e.g. house size, number of bedrooms).
- A **label** is the correct answer you're trying to predict (e.g. house price) — only present in supervised learning.
- Data is typically split into a **training set** (to learn from) and a **test set** (to evaluate on data the model hasn't seen).

Good features matter more than a fancy algorithm — this is why "feature engineering" is a major part of real ML work.`,
          },
          {
            id: "ml-types",
            title: "Types of Learning",
            duration: "15 min",
            type: "video",
            notes: `- **Supervised learning** — trained on labeled data (input → known correct output). E.g. regression, classification.
- **Unsupervised learning** — trained on unlabeled data, finds structure on its own. E.g. clustering.
- **Reinforcement learning** — an agent learns by trial and error, getting rewards/penalties for its actions.

Most beginner ML work, and most of this course, focuses on supervised learning.`,
          },
          {
            id: "ml-module-1-quiz",
            title: "Module Quiz: ML Foundations",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "ML Foundations" quiz on the supervised vs. unsupervised distinction and feature/label terminology.`,
          },
        ],
      },
      {
        title: "Supervised Learning",
        lessons: [
          {
            id: "ml-regression",
            title: "Regression",
            duration: "20 min",
            type: "video",
            notes: `Regression predicts a **continuous number** (e.g. price, temperature).

\`\`\`
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)      # learn from training data
predictions = model.predict(X_test)
\`\`\`

Linear regression fits a straight line (or hyperplane, with multiple features) that minimizes the distance between predictions and actual values.`,
          },
          {
            id: "ml-classification",
            title: "Classification",
            duration: "20 min",
            type: "video",
            notes: `Classification predicts a **category** (e.g. spam/not spam, pass/fail).

\`\`\`
from sklearn.linear_model import LogisticRegression

model = LogisticRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
\`\`\`

Despite the name, logistic regression is a classification algorithm — it outputs a probability that gets thresholded into a class.`,
          },
          {
            id: "ml-evaluation",
            title: "Model Evaluation Metrics",
            duration: "20 min",
            type: "video",
            notes: `For classification:
- **Accuracy** — % of predictions that were correct (misleading on imbalanced data).
- **Precision** — of everything predicted positive, how much actually was.
- **Recall** — of everything actually positive, how much was caught.

For regression: **Mean Squared Error (MSE)** and **R²** are the most common.

Always check more than accuracy — a model that always predicts "not spam" can be 95% accurate if only 5% of emails are spam, while catching zero actual spam.`,
          },
          {
            id: "ml-supervised-exercise",
            title: "Coding Exercise: Train a Classifier",
            duration: "60 min",
            type: "exercise",
            notes: `Using scikit-learn's built-in Iris dataset, split it into train/test sets, train a \`LogisticRegression\` classifier, and print its accuracy and a confusion matrix on the test set.`,
          },
          {
            id: "ml-module-2-quiz",
            title: "Module Quiz: Supervised Learning",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "Supervised Learning" quiz on regression, classification, and evaluation metrics.`,
          },
        ],
      },
      {
        title: "Unsupervised Learning & Neural Networks",
        lessons: [
          {
            id: "ml-clustering",
            title: "Clustering",
            duration: "20 min",
            type: "video",
            notes: `Clustering groups similar data points together without any labels — a classic unsupervised technique.

\`\`\`
from sklearn.cluster import KMeans

model = KMeans(n_clusters=3)
model.fit(X)
labels = model.labels_   # which cluster each point belongs to
\`\`\`

K-Means groups points around \`k\` central points ("centroids"), useful for tasks like customer segmentation where you don't know the categories in advance.`,
          },
          {
            id: "ml-neural-nets",
            title: "Introduction to Neural Networks",
            duration: "25 min",
            type: "video",
            notes: `A neural network is made of layers of interconnected "neurons," each applying a weighted sum plus a non-linear activation function.

- **Input layer** — receives the features
- **Hidden layer(s)** — learn intermediate representations
- **Output layer** — produces the prediction

Training adjusts the weights via **backpropagation**, gradually reducing prediction error. Neural networks shine especially on unstructured data like images and text.`,
          },
          {
            id: "ml-overfitting",
            title: "Overfitting & Regularization",
            duration: "20 min",
            type: "video",
            notes: `**Overfitting**: a model memorizes the training data (including its noise) instead of learning the general pattern — it performs great on training data but poorly on new data.

Signs: very high training accuracy, much lower test accuracy.

Fixes: get more training data, simplify the model, use regularization (penalizing overly complex models), or use cross-validation to tune settings more reliably.`,
          },
          {
            id: "ml-unsupervised-exercise",
            title: "Coding Exercise: Cluster a Dataset",
            duration: "45 min",
            type: "exercise",
            notes: `Apply \`KMeans\` with \`k=3\` to a 2D dataset (e.g. customer age vs. spending score), then plot the resulting clusters with different colors using Matplotlib.`,
          },
          {
            id: "ml-module-3-quiz",
            title: "Module Quiz: Unsupervised Learning & Neural Nets",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "Unsupervised Learning & Neural Nets" quiz.`,
          },
        ],
      },
      {
        title: "Applying ML & Certification",
        lessons: [
          {
            id: "ml-pipeline",
            title: "Building an ML Pipeline in Python",
            duration: "20 min",
            type: "video",
            notes: `A typical end-to-end ML workflow:
1. Load and clean the data (handle missing values, encode categories)
2. Split into train/test sets
3. Train a model
4. Evaluate on the test set
5. Tune and repeat

Keeping these steps consistent (often with \`sklearn.pipeline.Pipeline\`) prevents subtle bugs like accidentally training on data that includes the test set.`,
          },
          {
            id: "ml-final-project",
            title: "Final Project Submission",
            duration: "120 min",
            type: "exercise",
            notes: `Pick a public dataset (e.g. from Kaggle or scikit-learn's built-in datasets), build a full pipeline: clean the data, train a model (regression or classification, your choice), evaluate it with appropriate metrics, and write a short summary of your findings. Submit under **Submissions**.`,
          },
          {
            id: "ml-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `Covers the entire course. Score at least 75% to earn your **AI & Machine Learning** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },

  {
    id: "8",
    title: "Python for Data Science",
    category: "Data Science",
    level: "Intermediate",
    duration: "10 hours",
    students: 3980,
    rating: 4.9,
    instructor: "AcroEduVos Faculty",
    image: "/placeholder.svg?height=200&width=400&text=Python+Data+Science",
    description: "Learn Python programming for data analysis, visualization, and machine learning.",
    overview: `This course starts with core Python and builds up to real data analysis: cleaning messy data with pandas, computing with NumPy, and visualizing results with Matplotlib — the standard toolkit for data science in Python.

No prior programming experience is required for the first module, but the pace picks up once we reach data analysis.`,
    prerequisites: ["No prior programming experience required", "Python 3 installed, or use Google Colab / an online Python environment"],
    whatYouWillLearn: [
      "Python syntax: variables, control flow, functions",
      "Core data structures: lists, tuples, dictionaries, sets",
      "Read and clean real-world data with pandas",
      "Perform numerical computation with NumPy",
      "Visualize data with Matplotlib",
      "Complete an end-to-end data analysis project",
    ],
    video: { title: "Learn Python - Full Course for Beginners", creator: "freeCodeCamp.org", youtubeId: "rfscVS0vtbw" },
    modules: [
      {
        title: "Python Basics",
        lessons: [
          {
            id: "py-variables-types",
            title: "Variables & Data Types",
            duration: "20 min",
            type: "video",
            notes: `Python is dynamically typed — you don't declare a type, it's inferred from the value.

\`\`\`
age = 20            # int
price = 19.99        # float
name = "Aditi"        # str
is_enrolled = True   # bool

print(f"{name} is {age} years old")  # f-string formatting
\`\`\`

Use \`type(x)\` any time you want to check what type a value currently is.`,
          },
          {
            id: "py-control-flow",
            title: "Control Flow",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
score = 85
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"

for i in range(5):
    print(i)          # 0 1 2 3 4

n = 5
while n > 0:
    print(n)
    n -= 1
\`\`\`

Python uses **indentation** (not braces) to define code blocks — this is not optional, it's part of the syntax.`,
          },
          {
            id: "py-functions",
            title: "Functions",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
def average(numbers):
    return sum(numbers) / len(numbers)

scores = [90, 85, 78]
print(average(scores))  # 84.33...
\`\`\`

Functions can have default arguments (\`def greet(name="friend")\`) and Python supports multiple return values via tuples: \`return min_val, max_val\`.`,
          },
          {
            id: "py-module-1-quiz",
            title: "Module Quiz: Python Basics",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Python Basics" quiz on variables, control flow, and functions.`,
          },
        ],
      },
      {
        title: "Data Structures in Python",
        lessons: [
          {
            id: "py-collections",
            title: "Lists, Tuples, Dictionaries & Sets",
            duration: "25 min",
            type: "video",
            notes: `\`\`\`
scores = [90, 85, 78]          # list — ordered, mutable
point = (3, 4)                  # tuple — ordered, immutable
student = {"name": "Aditi", "score": 92}  # dict — key-value pairs
unique_tags = {"python", "sql", "python"} # set — no duplicates, {'python', 'sql'}

scores.append(100)
print(student["name"])
\`\`\`

Use a list for an ordered sequence you'll modify, a tuple for fixed data, a dict for labeled fields, and a set when you only care about uniqueness.`,
          },
          {
            id: "py-file-handling",
            title: "File Handling",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
with open("scores.txt", "r") as f:
    lines = f.readlines()

with open("output.txt", "w") as f:
    f.write("Average: 85\\n")
\`\`\`

The \`with\` statement automatically closes the file when the block ends, even if an error occurs — always prefer it over manually calling \`.close()\`.`,
          },
          {
            id: "py-structures-exercise",
            title: "Coding Exercise: Word Frequency Counter",
            duration: "45 min",
            type: "exercise",
            notes: `Read a text file, split it into words, and use a dictionary to count how many times each word appears. Print the 5 most common words. This combines file handling, dictionaries, and basic string methods (\`.lower()\`, \`.split()\`).`,
          },
          {
            id: "py-module-2-quiz",
            title: "Module Quiz: Data Structures",
            duration: "10 min",
            type: "quiz",
            notes: `Take the "Data Structures" quiz on lists, tuples, dicts, and sets.`,
          },
        ],
      },
      {
        title: "Data Analysis with NumPy & Pandas",
        lessons: [
          {
            id: "py-numpy",
            title: "NumPy Basics",
            duration: "20 min",
            type: "video",
            notes: `NumPy arrays are faster and more memory-efficient than Python lists for numerical work, and support element-wise math directly:

\`\`\`
import numpy as np

scores = np.array([90, 85, 78])
print(scores.mean())     # 84.33
print(scores * 2)        # [180 170 156] — no loop needed
\`\`\`

Nearly every data science library (pandas, scikit-learn) is built on top of NumPy arrays.`,
          },
          {
            id: "py-pandas",
            title: "Pandas DataFrames",
            duration: "25 min",
            type: "video",
            notes: `A \`DataFrame\` is a table — rows and named columns, like a spreadsheet.

\`\`\`
import pandas as pd

df = pd.read_csv("students.csv")
print(df.head())              # first 5 rows
print(df["score"].mean())     # average of one column
top = df[df["score"] >= 90]   # filter rows
\`\`\`

\`.read_csv()\`, \`.head()\`, column selection with \`[]\`, and boolean filtering are the four operations you'll use in almost every pandas script.`,
          },
          {
            id: "py-data-cleaning",
            title: "Data Cleaning",
            duration: "20 min",
            type: "video",
            notes: `Real-world data is messy. Common cleaning steps:

\`\`\`
df.isnull().sum()               # count missing values per column
df = df.dropna()                # drop rows with missing values
df["score"] = df["score"].fillna(df["score"].mean())  # or fill them
df = df.drop_duplicates()       # remove duplicate rows
\`\`\`

Always inspect data (\`.info()\`, \`.describe()\`) before analyzing it — bad assumptions about clean data produce wrong conclusions.`,
          },
          {
            id: "py-pandas-exercise",
            title: "Coding Exercise: Clean & Summarize a Dataset",
            duration: "60 min",
            type: "exercise",
            notes: `Load a CSV of your choice (or a sample students dataset), handle missing values appropriately, remove duplicates, and print summary statistics (mean, min, max) for a numeric column, grouped by a category column using \`.groupby()\`.`,
          },
          {
            id: "py-module-3-quiz",
            title: "Module Quiz: NumPy & Pandas",
            duration: "15 min",
            type: "quiz",
            notes: `Take the "NumPy & Pandas" quiz.`,
          },
        ],
      },
      {
        title: "Visualization & Certification",
        lessons: [
          {
            id: "py-matplotlib",
            title: "Plotting with Matplotlib",
            duration: "20 min",
            type: "video",
            notes: `\`\`\`
import matplotlib.pyplot as plt

plt.bar(df["name"], df["score"])
plt.xlabel("Student")
plt.ylabel("Score")
plt.title("Scores by Student")
plt.show()
\`\`\`

Use a bar chart for comparing categories, a line chart for trends over time, and a scatter plot for the relationship between two numeric variables.`,
          },
          {
            id: "py-final-project",
            title: "Final Project: Analyze a Dataset",
            duration: "120 min",
            type: "exercise",
            notes: `Pick any dataset (a CSV you find or one of pandas' sample datasets), and produce a short analysis: load and clean it with pandas, compute at least 3 summary statistics, and create 2 visualizations with Matplotlib that support a conclusion you state in a few sentences. Submit under **Submissions**.`,
          },
          {
            id: "py-cert-exam",
            title: "Final Certification Exam",
            duration: "45 min",
            type: "quiz",
            notes: `Covers the entire course. Score at least 75% to earn your **Python for Data Science** certificate.`,
          },
        ],
      },
    ],
    certificationRequirements: [
      "Complete all course modules",
      "Score at least 70% on all module quizzes",
      "Complete and submit the final project",
      "Pass the final certification exam with a score of at least 75%",
    ],
  },
]

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id)
}

export function getAllLessons(course: Course): Lesson[] {
  return course.modules.flatMap((m) => m.lessons)
}

export function findLesson(courseId: string, lessonId: string) {
  const course = getCourseById(courseId)
  if (!course) return null

  for (let moduleIndex = 0; moduleIndex < course.modules.length; moduleIndex++) {
    const module = course.modules[moduleIndex]
    const lessonIndex = module.lessons.findIndex((l) => l.id === lessonId)
    if (lessonIndex !== -1) {
      const flat = getAllLessons(course)
      const flatIndex = flat.findIndex((l) => l.id === lessonId)
      return {
        course,
        module,
        moduleIndex,
        lesson: module.lessons[lessonIndex],
        lessonIndex,
        prev: flatIndex > 0 ? flat[flatIndex - 1] : null,
        next: flatIndex < flat.length - 1 ? flat[flatIndex + 1] : null,
      }
    }
  }
  return null
}

export function courseTotals(course: Course) {
  const lessons = getAllLessons(course)
  return { totalLessons: lessons.length }
}
