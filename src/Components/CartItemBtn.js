import React from 'react';
import { BsDash, BsPlus } from 'react-icons/bs';

function CartItemBtn({ amount, setDecrease, setIncrease }) {
  return (
    <div className="flex items-center space-x-4 bg-gray-100 rounded-lg p-1 w-fit">
      <button
        onClick={setDecrease}
        className="p-1 px-2 hover:bg-white rounded shadow-sm transition-all duration-200 text-gray-600 hover:text-primary-600 active:scale-95 disabled:opacity-50"
        title="Decrease"
        aria-label="Decrease quantity"
      >
        <BsDash className="w-5 h-5" />
      </button>

      <div className="w-8 text-center font-bold text-gray-900 select-none">
        {amount}
      </div>

      <button
        onClick={setIncrease}
        className="p-1 px-2 hover:bg-white rounded shadow-sm transition-all duration-200 text-gray-600 hover:text-primary-600 active:scale-95 disabled:opacity-50"
        title="Increase"
        aria-label="Increase quantity"
      >
        <BsPlus className="w-5 h-5" />
      </button>
    </div>
  );
}

export default CartItemBtn;