import { useState } from 'react';

const StringCalculator= () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState('');

  // const handleCalculate = () => {
    // try {
    //   setError('');
    //   const numbers = input
    //     .split(/[\s,]+/)
    //     .filter(Boolean)
    //     .map(Number);

    //   if (numbers.some(isNaN)) {
    //     setError('Please enter only numbers separated by commas or spaces.');
    //     setResult(null);
    //     return;
    //   }

    //   const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    //   setResult(sum);
    // } catch {
    //   setError('An unexpected error occurred.');
    // } 
  // };

   const handleCalculate = () => {
    const { result, error } = calculateStringSum(input)
    setResult(result)
    setError(error)
  }

  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: '#fff',
        color: '#909090'
      }} //Changed a forground color to meet a raito
    >
      {/* WCAG 2.2.1 (Non-text Content) Added a descrptive alt text for image*/}
      <img
        src='https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        width={600}
        height={400}
        alt='Abstract calculator illustration'
      />

      {/* WCAG 2.1 - 2.4.6 Headings and Labels */}
      <h1>String Calculator</h1>

      {/*Added a label for matching text area*/}
      <label htmlFor='numbers-input'>
        {/*Single web page having onley one h1 so made it as h2 */}
        <h2 style={{ fontSize: '20px' }}>Enter numbers</h2>
      </label>

      <textarea
        id='numbers-input' //linked with label
        style={{ margin: '10px 0', color: '#aaa' }}
        placeholder='Enter numbers (eg. 1,2,3)'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* Use semantic HTML button instead of div */}
      <button
        onClick={handleCalculate}
        onKeyDown={(e) => {if (e.key === 'Enter') handleCalculate();}} //Not required for button to add onKeyDown
        style={{
          padding: '10px',
          backgroundColor: '#007ea7',  //to meet a contrast raito changed a background color 008cba to 007ea7
          color: '#fff',
          border: 'none',
          display: 'block'
        }}>
        Calculate
      </button>

      {/*To announce a result added a aria-live polite */}
      {result !== null && <p aria-live='polite' style={{ color: 'green', fontWeight: 'bold' }}>Result: {result}</p>}

      {error && (
        <div role='alert' aria-live='assertive'
          style={{
            color: '#a80000',
            marginTop: '15px',
            backgroundColor: '#ffe5e5',
            padding: '10px',
            borderRadius: '5px',
            fontWeight: 'bold',
          }}
        >
          {error}
        </div>
      )}

      {/* To announce a alert for user added a role is alert*/}
      {!error && (
        <div role='alert' aria-live='polite'>
          <p style={{ color: '#737373' }}>Make sure you enter numbers correctly!</p>
        </div>
      )}
    </div>
  );
};

export default StringCalculator;


export const calculateStringSum = (input: string): { result: number | null; error: string } => {
  try {
    const numbers = input
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number)

    if (numbers.some(isNaN)) {
      return {
        result: null,
        error: 'Please enter only numbers separated by commas or spaces.',
      }
    }

    const sum = numbers.reduce((acc, curr) => acc + curr, 0)
    return { result: sum, error: '' }
  } catch {
    return { result: null, error: 'An unexpected error occurred.' }
  }
}
