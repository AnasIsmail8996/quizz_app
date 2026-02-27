const questions = [
    {
        id: 1,
        question: "JavaScript mein 'typeof null' ka output kya hota hai?",
        options: ["null", "undefined", "object", "number"],
        correctAnswer: 2,
        explanation: "'typeof null' ka result 'object' hota hai — yeh JavaScript ki ek purani bug hai.",
    },
    {
        id: 2,
        question: "React mein state manage karne ke liye kaun sa hook use hota hai?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        correctAnswer: 1,
        explanation: "useState hook component mein state add karne ke liye use hota hai.",
    },
    {
        id: 3,
        question: "CSS mein 'Flexbox' ka main axis by default kaun sa hota hai?",
        options: ["Vertical", "Horizontal", "Diagonal", "None"],
        correctAnswer: 1,
        explanation: "Flexbox ka default main axis horizontal (row) hota hai.",
    },
    {
        id: 4,
        question: "HTML mein sabse bada heading tag kaun sa hai?",
        options: ["<h6>", "<h3>", "<h1>", "<heading>"],
        correctAnswer: 2,
        explanation: "<h1> sabse bada heading tag hai HTML mein.",
    },
    {
        id: 5,
        question: "JavaScript mein '===' operator kya check karta hai?",
        options: [
            "Sirf value",
            "Sirf type",
            "Value aur type dono",
            "Koi bhi nahi",
        ],
        correctAnswer: 2,
        explanation: "'===' strict equality operator hai jo value aur type dono check karta hai.",
    },
    {
        id: 6,
        question: "React mein component lifecycle ke liye kaun sa hook use hota hai?",
        options: ["useState", "useEffect", "useCallback", "useContext"],
        correctAnswer: 1,
        explanation: "useEffect hook side effects aur lifecycle methods handle karta hai.",
    },
    {
        id: 7,
        question: "Git mein nayi branch banane ka command kya hai?",
        options: [
            "git new branch",
            "git checkout -b",
            "git create branch",
            "git branch new",
        ],
        correctAnswer: 1,
        explanation: "'git checkout -b branch-name' se nayi branch ban jaati hai.",
    },
    {
        id: 8,
        question: "JavaScript mein array ka pehla element remove karne ke liye kaun sa method use hota hai?",
        options: ["pop()", "shift()", "splice()", "delete()"],
        correctAnswer: 1,
        explanation: "shift() method array ka pehla element remove karta hai.",
    },
    {
        id: 9,
        question: "CSS mein 'position: absolute' kis ke relative hota hai?",
        options: [
            "Browser window",
            "Parent element",
            "Nearest positioned ancestor",
            "Body tag",
        ],
        correctAnswer: 2,
        explanation: "'position: absolute' nearest positioned (non-static) ancestor ke relative hota hai.",
    },
    {
        id: 10,
        question: "Node.js kis engine par chalta hai?",
        options: ["SpiderMonkey", "V8", "Chakra", "JavaScriptCore"],
        correctAnswer: 1,
        explanation: "Node.js Google ka V8 JavaScript engine use karta hai.",
    },
];

export default questions;
