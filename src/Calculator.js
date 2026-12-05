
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
