const Loader = ({
  size = "md",
  fullScreen = false,
  text = "",
}) => {

  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-4",
    lg: "w-14 h-14 border-4",
  };

  return (
    <div
      className={`flex flex-col items-center justify-center ${fullScreen ? "min-h-screen" : "min-h-[150px]"
        }`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`rounded-full animate-spin border-gray-300 border-t-blue-600 ${sizeClasses[size]}`}
      ></div>

      {text && (
        <p className="mt-3 text-sm text-gray-500">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loader;