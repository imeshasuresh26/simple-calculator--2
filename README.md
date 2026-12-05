# Ex04 – Simple Calculator Using React.js

## Date: 05.12.2026

## Name:Imesha.S
## Register Number:212225040131

---

## AIM

To develop a Simple Calculator using React.js with a clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM

### STEP 1: Create a React App
Create a new React application.

### STEP 2: Open the Terminal
Run the following commands:

```bash
npx create-react-app simple-calculator
cd simple-calculator
npm start
```

### STEP 3: Create Calculator Component
Inside the `src/` folder, create a new file named `Calculator.js` and define the basic structure of the calculator component.

### STEP 4: Plan the User Interface
Design the calculator interface with the following elements:
- Display screen
- Number buttons (0–9)
- Arithmetic operators (+, -, *, /)
- Clear button (C)
- Equal button (=)

### STEP 5: Create CSS File
Create a new file named `Calculator.css` inside the `src/` folder and add the required styling to make the calculator attractive and responsive.

### STEP 6: Modify App.js
Open `src/App.js` and import the `Calculator` component. Render the component inside the `App` function.

### STEP 7: Start the Development Server
Run the following command:

```bash
npm start
```

### STEP 8: Open the Application
Open the following URL in a web browser:

http://localhost:3000/

### STEP 9: Test the Calculator
Enter numbers and perform arithmetic operations to verify the calculator's functionality.

### STEP 10: Refine the Design
Fix any styling issues and improve the layout, appearance, and placement of the calculator elements.

### STEP 11: Deploy the Website
Prepare the React application for deployment.

### STEP 12: Upload to GitHub Pages
Upload the project to GitHub and deploy it using GitHub Pages for free hosting.

---

## PROGRAM

The React application is developed using the following files:

- `App.js` – Main application component.
- `Calculator.js` – Handles calculator functionality and button operations.
- `Calculator.css` – Defines the styling and layout of the calculator.

The calculator supports basic arithmetic operations such as addition, subtraction, multiplication, and division.
# programs are:
App.js
```

import React from 'react';
import Calculator from './Calculator';

function App() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App;

```
Calculator.js
```

import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {

    const [display, setDisplay] = useState('0');

    const handleClick = (value) => {

        if (value === 'C') {
            setDisplay('0');
        }

        else if (value === '=') {
            try {
                const expression = display.match(
                    /^(-?\d+\.?\d*)([+\-*/])(-?\d+\.?\d*)$/
                );

                if (!expression) {
                    setDisplay('Error');
                    return;
                }

                const num1 = Number(expression[1]);
                const operator = expression[2];
                const num2 = Number(expression[3]);

                let result;

                switch (operator) {
                    case '+':
                        result = num1 + num2;
                        break;
                    case '-':
                        result = num1 - num2;
                        break;
                    case '*':
                        result = num1 * num2;
                        break;
                    case '/':
                        result = num2 === 0 ? 'Error' : num1 / num2;
                        break;
                    default:
                        result = 'Error';
                }

                setDisplay(String(result));
            }
            catch {
                setDisplay('Error');
            }
        }

        else {
            if (display === '0' || display === 'Error') {
                setDisplay(value);
            }
            else {
                setDisplay(display + value);
            }
        }
    };

    return (
        <div className="calculator">

            <h1>Simple Calculator</h1>

            <input
                type="text"
                className="display"
                value={display}
                readOnly
            />

            <div className="buttons">

                {['7', '8', '9', '/',
                  '4', '5', '6', '*',
                  '1', '2', '3', '-',
                  'C', '0', '=', '+'].map((item) => (

                    <button
                        key={item}
                        onClick={() => handleClick(item)}
                    >
                        {item}
                    </button>

                ))}

            </div>

        </div>
    );
}

export default Calculator;

```
Calculator.css
```

/* Overall page */
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    font-family: 'Segoe UI', Arial, sans-serif;
    background: linear-gradient(135deg, #100b24, #241044, #101b38);
    display: flex;
    justify-content: center;
    align-items: center;
}

/* Calculator box */
.calculator {
    width: 340px;
    padding: 28px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 25px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(15px);
    text-align: center;
}

/* Heading */
.calculator h1 {
    color: #ffffff;
    font-size: 25px;
    letter-spacing: 1px;
    margin-bottom: 25px;
}

/* Display screen */
.display {
    width: 100%;
    height: 70px;
    padding: 15px;
    margin-bottom: 22px;
    background: rgba(0, 0, 0, 0.35);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 14px;
    font-size: 30px;
    font-weight: bold;
    text-align: right;
    outline: none;
}

/* Button layout */
.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

/* All buttons */
button {
    height: 58px;
    border: none;
    border-radius: 15px;
    background: #30264b;
    color: #ffffff;
    font-size: 21px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

/* Hover effect */
button:hover {
    background: #514078;
    transform: translateY(-3px);
    box-shadow: 0 7px 18px rgba(153, 91, 255, 0.3);
}

/* Click effect */
button:active {
    transform: scale(0.93);
}

/* Operator buttons */
button:nth-child(4),
button:nth-child(8),
button:nth-child(12),
button:nth-child(16) {
    background: linear-gradient(135deg, #8b5cf6, #6d28d9);
    color: white;
}

/* Clear button */
button:nth-child(13) {
    background: linear-gradient(135deg, #ff6b81, #e63964);
    color: white;
}

/* Equal button */
button:nth-child(15) {
    background: linear-gradient(135deg, #06b6d4, #2563eb);
    color: white;
}

/* Responsive design */
@media (max-width: 400px) {
    .calculator {
        width: 90%;
        padding: 20px;
    }

    button {
        height: 52px;
    }
}

```
---

## OUTPUT

The Simple Calculator application displays a calculator interface with number buttons, arithmetic operators, a clear button, and an equal button. It accepts user input and displays the calculated result.
<img width="1917" height="1013" alt="Screenshot 2026-12-05 140845" src="https://github.com/user-attachments/assets/365094b9-0388-4aa8-9211-10b16c6249c3" />
<img width="590" height="712" alt="Screenshot 2026-12-05 140859" src="https://github.com/user-attachments/assets/75118396-0d58-4abf-9e94-f1dc8fc1dcd9" />

<img width="480" height="707" alt="Screenshot 2026-12-05 140907" src="https://github.com/user-attachments/assets/2e6d8ded-4451-4a04-ac3b-71001c526b00" />

---

## RESULT

Thus, the Simple Calculator using React.js was successfully developed and executed with a clean, responsive user interface and basic arithmetic operations.
