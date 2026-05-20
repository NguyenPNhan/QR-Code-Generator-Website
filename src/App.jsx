import { useState } from 'react';
import { QRCode } from 'react-qr-code';

export default function App() {
  const [qrCode, setQrCode] = useState('');
  const [input, setInput] = useState('');

  const generateOnClick = () => {
    setQrCode(input);
    setInput('');
    console.log(qrCode);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-20 gap-5">
      <div className="flex flex-col items-center gap-5">
        <h1 className="font-bold text-3xl">QR Code Generator</h1>
        <input
          onChange={(event) => setInput(event.target.value)}
          type="text"
          name="qr-code"
          value={input}
          placeholder="Enter your value here"
          className="border p-2 rounded w-60"
        />
        <button
          className="rounded-2xl bg-blue-500 hover:bg-blue-400 hover:cursor-pointer font-bold p-3 text-white disabled:bg-gray-400"
          onClick={generateOnClick}
          disabled={!input.trim()}
        >
          Generate QR Code
        </button>
      </div>
      {qrCode && (
        <QRCode
          id="qr-code-value"
          value={qrCode}
          size={400}
        />
      )}
    </div>
  );
}