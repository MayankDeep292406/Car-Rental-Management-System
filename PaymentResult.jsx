import { useLocation, useNavigate } from "react-router-dom";

export default function PaymentResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const status = state?.status;
  const car = state?.car;

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {status === "success" ? (
        <>
          <h1 className="text-3xl font-bold text-green-600 mb-4">
            ✅ Payment Successful!
          </h1>
          <p className="mb-4">Your booking for {car?.name} is confirmed.</p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-blue-600 text-white rounded"
          >
            Back to Browse
          </button>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            ❌ Payment Failed!
          </h1>
          <p className="mb-4">
            Booking not confirmed. You used all 3 attempts.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-blue-600 text-white rounded"
          >
            Try Again
          </button>
        </>
      )}
    </div>
  );
}
