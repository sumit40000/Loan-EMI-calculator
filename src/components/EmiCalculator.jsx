import { useState } from "react";
import { calculateEmi, formatINR, validateInputs } from "../utils/emi";

export const EmiCalculator = () => {
  const [amount, setAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("10.5");
  const [tenure, setTenure] = useState("3");
  const [tenureType, setTenureType] = useState("years");

  const errors = validateInputs({ amount, interestRate, tenure });
  const isValid =
    amount !== "" &&
    interestRate !== "" &&
    tenure !== "" &&
    Object.keys(errors).length === 0;

  const results = isValid
    ? calculateEmi(parseFloat(amount), parseFloat(interestRate), parseFloat(tenure), tenureType)
    : null;

  return (
    <div className="bg-white rounded-2xl shadow-lg w-full max-w-3xl overflow-hidden border border-slate-200">
      <div className="bg-slate-900 text-white px-6 py-5">
        <h1 className="text-xl font-bold tracking-tight">Loan EMI Calculator</h1>
        <p className="text-sm text-slate-300 mt-0.5">
          Plan your monthly repayments with clarity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="p-6 space-y-5">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-1.5">
              Loan Amount (₹)
            </label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 500000"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 transition ${
                errors.amount
                  ? "border-red-500 focus:ring-red-200 bg-red-50"
                  : "border-slate-300 focus:border-blue-600 focus:ring-blue-100"
              }`}
            />
            {errors.amount && (
              <p className="text-red-600 text-xs mt-1">{errors.amount}</p>
            )}
          </div>

          <div>
            <label htmlFor="rate" className="block text-sm font-medium text-slate-700 mb-1.5">
              Annual Interest Rate (%)
            </label>
            <input
              id="rate"
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="e.g. 10.5"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 transition ${
                errors.interestRate
                  ? "border-red-500 focus:ring-red-200 bg-red-50"
                  : "border-slate-300 focus:border-blue-600 focus:ring-blue-100"
              }`}
            />
            {errors.interestRate && (
              <p className="text-red-600 text-xs mt-1">{errors.interestRate}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="tenure" className="text-sm font-medium text-slate-700">
                Loan Tenure
              </label>
              <div className="flex rounded-lg border border-slate-300 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setTenureType("years")}
                  className={`px-3 py-1 text-xs font-medium cursor-pointer transition ${
                    tenureType === "years"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Years
                </button>
                <button
                  type="button"
                  onClick={() => setTenureType("months")}
                  className={`px-3 py-1 text-xs font-medium cursor-pointer transition ${
                    tenureType === "months"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Months
                </button>
              </div>
            </div>
            <input
              id="tenure"
              type="number"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder={tenureType === "years" ? "e.g. 3" : "e.g. 36"}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 transition ${
                errors.tenure
                  ? "border-red-500 focus:ring-red-200 bg-red-50"
                  : "border-slate-300 focus:border-blue-600 focus:ring-blue-100"
              }`}
            />
            {errors.tenure && (
              <p className="text-red-600 text-xs mt-1">{errors.tenure}</p>
            )}
          </div>
        </div>

        <div className="bg-slate-50 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-200">
          <div className="text-center pb-5 border-b border-dashed border-slate-300">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Monthly EMI
            </span>
            <p className="text-3xl font-bold text-blue-700 mt-1">
              {results ? formatINR(results.monthlyEmi) : "—"}
            </p>
          </div>

          <div className="space-y-3 my-5 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Principal Amount</span>
              <span className="font-semibold text-slate-900">
                {results ? formatINR(parseFloat(amount)) : "—"}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Total Interest Payable</span>
              <span className="font-semibold text-amber-600">
                {results ? formatINR(results.totalInterest) : "—"}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-slate-200 text-slate-900 font-semibold text-base">
              <span>Total Amount Payable</span>
              <span>{results ? formatINR(results.totalPayable) : "—"}</span>
            </div>
          </div>

          {results && (
            <div>
              <div className="w-full h-2.5 bg-amber-400 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${results.principalPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  Principal ({results.principalPercent}%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  Interest ({100 - results.principalPercent}%)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};