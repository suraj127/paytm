import React, { useState } from 'react';

const PaymentEntryScreen = ({ onSubmit, onBack }) => {
  const [recipientName, setRecipientName] = useState('');
  const [amount, setAmount] = useState('');
  const [recipientUpiId, setRecipientUpiId] = useState('');
  const [dateTime, setDateTime] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ recipientName, amount, recipientUpiId, dateTime });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="flex justify-start mb-6">
          <button onClick={onBack} className="text-blue-500 hover:text-blue-700">
            &larr; Back
          </button>
        </div>
        <h1 className="text-2xl font-bold mb-6 text-center">Enter Payment Details</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="recipientName" className="block text-gray-700 font-bold mb-2">
              Recipient Name
            </label>
            <input
              type="text"
              id="recipientName"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="e.g., Rapido"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="amount" className="block text-gray-700 font-bold mb-2">
              Amount
            </label>
            <input
              type="number"
              id="amount"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="e.g., 95"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="recipientUpiId" className="block text-gray-700 font-bold mb-2">
              Recipient UPI ID
            </label>
            <input
              type="text"
              id="recipientUpiId"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="e.g., paytm-76881028@ptybl"
              value={recipientUpiId}
              onChange={(e) => setRecipientUpiId(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="dateTime" className="block text-gray-700 font-bold mb-2">
              Date and Time
            </label>
            <input
              type="datetime-local"
              id="dateTime"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentEntryScreen;
