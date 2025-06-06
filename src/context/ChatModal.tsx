import React, { useRef, useEffect } from 'react';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                modalRef.current &&
                !modalRef.current.contains(event.target as Node)
            ) {
                onClose();
            }
        }
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50">
            <div
                ref={modalRef}
                className="mt-[20%] relative w-96 h-[600px] bg-white rounded-lg shadow-xl overflow-hidden flex flex-col"
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-4 z-10 bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
                >
                    ✕
                </button>

                {/* iframe fills the modal */}
                <iframe
                    src="https://copilotstudio.microsoft.com/environments/Default-b0bb4b52-58d1-4d0d-b9fd-d852621e22dd/bots/cr0a0_agent3PPOLX/webchat?__version__=2"
                    allow="microphone"
                    title="Chatbot"
                    className="border-none w-full flex-grow"
                />
            </div>
        </div>
    );
};

export default ChatModal;
