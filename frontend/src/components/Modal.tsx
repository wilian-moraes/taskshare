import React, { useEffect, useState } from 'react';

interface ModalProps {
  title: string;
  buttonText: string;
  modalSize?: string;
  onClose: () => void;
  onSubmit?: () => void;
  children: React.ReactNode;
}

export default function Modal({ title, buttonText, modalSize, onClose, onSubmit, children }: ModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const handleSubmit = async () => {
    if (!onSubmit) return;
  
    try {
      await onSubmit();
      handleClose();
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  };

  const handleClickOutside = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div
      className={`fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClickOutside}
    >
      <div
        className={`bg-white w-full ${modalSize ? modalSize : "max-w-xl"} rounded-lg max-h-screen overflow-y-auto transition-opacity duration-500 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-blue-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between px-2 pt-5 items-center mb-4 mx-3">
          <h2 className="text-lg font-semibold mx-auto">{title}</h2>
          <span className='text-gray-500 text-2xl leading-none cursor-pointer hover:text-black transition-colors' onClick={handleClose}>✕</span>
        </div>
        <div className="border-t border-gray-400"></div>
        <div className="mb-4 mx-4 p-5">
          {children}
        </div>
        <div className="flex pb-5 justify-center">
          <button
            onClick={onSubmit ? handleSubmit : handleClose}
            className="px-4 py-2 bg-pink-500 text-slate-100 rounded-lg hover:bg-pink-600 transition cursor-pointer"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
