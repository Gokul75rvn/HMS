function Alert({ type, message, onClose }) {
  try {
    const bgColor = type === 'error' ? 'bg-red-100' : 'bg-green-100';
    const textColor = type === 'error' ? 'text-red-800' : 'text-green-800';
    const iconName = type === 'error' ? 'circle-x' : 'circle-check';

    return (
      <div className={`${bgColor} ${textColor} px-4 py-3 rounded-lg mb-4 flex items-center justify-between`}>
        <div className="flex items-center space-x-2">
          <div className={`icon-${iconName} text-lg`}></div>
          <span>{message}</span>
        </div>
        <button onClick={onClose} className="hover:opacity-70">
          <div className="icon-x text-lg"></div>
        </button>
      </div>
    );
  } catch (error) {
    console.error('Alert component error:', error);
    return null;
  }
}