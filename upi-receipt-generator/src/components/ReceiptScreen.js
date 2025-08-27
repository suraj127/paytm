import React, { useState, useEffect } from 'react';

// A function to convert number to words
function numberToWords(num) {
    const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    // Convert num to a string to handle it
    const numString = num.toString();

    if (num < 0) throw new Error('Negative numbers are not supported.');
    if (num === 0) return 'zero';

    if (num < 20) {
        return ones[num];
    }

    if (numString.length === 2) {
        return (tens[numString[0]] + ' ' + ones[numString[1]]).trim();
    }

    if (numString.length === 3) {
        if (numString[1] === '0' && numString[2] === '0')
            return ones[numString[0]] + ' hundred';
        else
            return ones[numString[0]] + ' hundred and ' + numberToWords(+(numString[1] + numString[2]));
    }

    if (numString.length === 4) {
        const end = +(numString[1] + numString[2] + numString[3]);
        if (end === 0) return ones[numString[0]] + ' thousand';
        if (end < 100) return ones[numString[0]] + ' thousand and ' + numberToWords(end);
        return ones[numString[0]] + ' thousand ' + numberToWords(end);
    }
    // Extend to support larger numbers if necessary
    return "Number out of range";
}


const ReceiptScreen = ({ userData, paymentData, onBack }) => {
  const [upiRefNo, setUpiRefNo] = useState('');

  useEffect(() => {
    // Generate a random 12-digit UPI reference number
    const refNo = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    setUpiRefNo(refNo);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(upiRefNo).then(() => {
      alert('UPI Reference Number copied to clipboard!');
    }, () => {
      alert('Failed to copy UPI Reference Number.');
    });
  };

  const formatDateTime = (dateTime) => {
    if (!dateTime) return '';
    const date = new Date(dateTime);
    const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const day = date.toLocaleDateString('en-US', { day: '2-digit' });
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${time}, ${day} ${month} ${year}`;
  }

  // Capitalize first letter of each word
  const toTitleCase = (str) => {
    return str.replace(
      /\w\S*/g,
      function(txt) {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
      }
    );
  }

  return (
    <div className="min-h-screen flex items-start justify-center bg-gradient-to-b from-[#F5FBFF] to-white p-6">
      <div className="w-full max-w-[420px]">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-1 rounded-full hover:bg-gray-100">
              {/* back arrow */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Paid Successfully</h1>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a className="text-[#06A6D0] hover:underline cursor-pointer">Share</a>
            <a className="text-[#06A6D0] hover:underline cursor-pointer">Help</a>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-md p-5 border border-transparent" style={{ borderColor: 'rgba(0,0,0,0.02)' }}>
          {/* Amount Section */}
          <div>
            <p className="text-sm text-gray-500 mb-2">Amount</p>
            <div className="flex items-center gap-3">
              <div className="text-4xl font-extrabold">₹{paymentData?.amount}</div>
              <div className="ml-1 w-7 h-7 flex items-center justify-center rounded-full bg-[#1BB76E] shadow-sm">
                {/* white check */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17L4 12" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-sm text-gray-700 mt-2">Rupees {toTitleCase(numberToWords(paymentData?.amount || 0))} Only</p>

            {/* Travel tag and Split button */}
            <div className="mt-4 flex items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7F7F9] text-[#066B79] text-sm font-medium">
                {/* airplane icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 16L22 9L13 12L9 4L2 16Z" stroke="#066B79" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Travel
              </div>
              <a className="text-sm text-[#06A6D0] hover:underline">Edit</a>
            </div>

            <button className="mt-4 px-4 py-2 border-2 border-[#06C2D6] rounded-lg text-[#06C2D6] font-medium text-sm">Split this Payment</button>
          </div>

          <hr className="my-4 border-t border-gray-100" />

          {/* To Section */}
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <p className="text-sm text-gray-500">To</p>
              <h2 className="text-xl font-semibold text-gray-900">{paymentData?.recipientName}</h2>
              <p className="text-xs text-gray-500 mt-2">UPI ID:</p>
              <p className="text-sm text-gray-700 mt-1">{paymentData?.recipientUpiId}</p>

              <button className="mt-4 px-3 py-2 border border-[#C7F0F6] rounded-lg text-[#06C2D6] text-sm">View History</button>
            </div>
            <div className="w-14 h-14 rounded-full bg-[#FFF5E6] flex items-center justify-center">
              {/* taxi icon */}
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="7" width="18" height="9" rx="2" stroke="#F4B84D" strokeWidth="1.2"/>
                <circle cx="7.5" cy="17.5" r="1.5" fill="#F4B84D"/>
                <circle cx="16.5" cy="17.5" r="1.5" fill="#F4B84D"/>
              </svg>
            </div>
          </div>

          <hr className="my-4 border-t border-gray-100" />

          {/* From Section */}
          <div>
            <p className="text-sm text-gray-500">From</p>
            <h2 className="text-xl font-semibold text-gray-900">{userData?.name}</h2>
            <p className="text-sm text-gray-700 mt-2">UPI ID: {userData?.upiId}</p>
            <p className="text-sm text-gray-700">{userData?.bankName} - {userData?.accountNumber} <span className="ml-2">🧾</span></p>

            <p className="text-sm text-gray-500 mt-4">Paid at {formatDateTime(paymentData?.dateTime)}</p>
            <p className="text-sm text-gray-700 mt-1">UPI Ref No: <span className="font-medium">{upiRefNo}</span> <span onClick={handleCopy} className="text-[#06A6D0] ml-2 cursor-pointer">Copy</span></p>
          </div>

          <div className="mt-6 flex items-center justify-center text-xs text-gray-400">
            <span className="mr-2">Powered by</span>
            <div className="flex items-center gap-2">
              <div className="text-[10px] font-bold">UPI</div>
              <div className="text-[10px] font-medium">SBI</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReceiptScreen;
