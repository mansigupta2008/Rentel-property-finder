const Loader = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[60vh]">

      <div
        className="
          h-12
          w-12
          animate-spin
          rounded-full
          border-4
          border-blue-600
          border-t-transparent
        "
      ></div>

      <p className="mt-4 text-gray-600 font-medium">
        Loading...
      </p>

    </div>
  );
};

export default Loader;