export const formatINR = (num) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);

export const validateInputs = ({ amount, interestRate, tenure }) => {
  const errors = {};
  const p = parseFloat(amount);
  const r = parseFloat(interestRate);
  const t = parseFloat(tenure);

  if (amount !== "" && (isNaN(p) || p <= 0)) {
    errors.amount = "Enter a valid loan amount greater than 0";
  }
  if (interestRate !== "" && (isNaN(r) || r < 0 || r > 50)) {
    errors.interestRate = "Enter a valid rate (0% – 50%)";
  }
  if (tenure !== "" && (isNaN(t) || t <= 0 || !Number.isInteger(t))) {
    errors.tenure = "Enter a valid whole number";
  }

  return errors;
};

export const calculateEmi = (principal, annualRate, tenure, tenureType) => {

  const monthlyRate = annualRate / 12 / 100;
  const months = tenureType === "years" ? tenure * 12 : tenure;
  
    let totalPayable ;
    let totalInterest ;
    let monthlyEmi;
 if(annualRate == 0){
    totalPayable = principal;
    totalInterest = 0;
    monthlyEmi = principal/months;
    return {
        monthlyEmi, 
        totalInterest,
        totalPayable,
        principalPercent: Math.round((principal/totalPayable)*100),
    };
 }

  const factor = Math.pow(1 + monthlyRate, months);
  monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  totalPayable = monthlyEmi * months;
  totalInterest = totalPayable - principal;
  
  return {
    monthlyEmi,
    totalInterest,
    totalPayable,
    principalPercent: Math.round((principal / totalPayable) * 100),
  };
};