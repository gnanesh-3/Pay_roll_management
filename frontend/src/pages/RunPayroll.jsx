import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useState } from "react";

export default function RunPayroll() {
  const { register, handleSubmit, reset } = useForm();
  const [result, setResult] = useState(null);

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/statutory/payroll",
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Payroll Calculated!");
      setResult(res.data.payroll);
      reset(); // Clear form after run

    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to run payroll");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-xl mx-auto bg-white p-6 shadow rounded">
        <h2 className="text-2xl font-semibold mb-4">Run Payroll</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3 mb-4">

          <input
            className="border p-2 rounded"
            placeholder="Employee ID"
            {...register("employeeCode", { required: true })}
          />

          <input
            className="border p-2 rounded"
            placeholder="Country"
            {...register("country", { required: true })}
          />

          <input
            className="border p-2 rounded"
            placeholder="State"
            {...register("state", { required: true })}
          />

          <button className="bg-indigo-600 text-white p-2 rounded mt-2">
            Generate Payroll
          </button>
        </form>

        {/* Payroll Result */}
        {result && (
          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-2">Payroll Result</h3>
            <pre className="bg-gray-100 p-4 rounded text-sm">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
