export default function BarsLoader() {
  return (
    <>
      <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
        <div className="flex items-center justify-center w-full h-full">
          <div className="flex space-x-1">
            <div className="w-2 h-6 bg-blue-600 animate-fastBounce"></div>
            <div className="w-2 h-6 bg-blue-600 animate-fastBounce animation-delay-100"></div>
            <div className="w-2 h-6 bg-blue-600 animate-fastBounce animation-delay-200"></div>
          </div>
        </div>
      </div>
    </>
  );
}
