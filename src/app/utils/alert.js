export default function FullScreenAlert({
  type = "success",
  message,
  onClose,
}) {
  const onConfirm = () => {
    console.log(onClose);
    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-80 rounded-2xl shadow-xl p-6 animate-fadeIn">
        {/* ICON */}
        {type === "success" ? (
          <div className="flex justify-center mb-3">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        ) : (
          <div className="flex justify-center mb-3">
            <svg
              className="w-12 h-12 text-red-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 9v3m0 4h.01M4.93 4.93l14.14 14.14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {/* MESSAGE */}
        <p className="text-center text-gray-800 text-lg font-medium">
          {message}
        </p>

        {/* BUTTON */}
        <button
          type="button"
          onClick={() => onConfirm()}
          className="mt-5 w-full bg-teal-600 text-white py-2 rounded-xl hover:bg-teal-700 transition"
        >
          OK
        </button>
      </div>
    </div>
  );
}
