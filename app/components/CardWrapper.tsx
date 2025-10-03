

interface CardProps {
  title: string;
  value: number;
  type: string;
  currency?: { locale: string; currency: string }; // opcional
}

const CardWrapper: React.FC<CardProps> = ({ title, value, type, currency }) => {
  const formattedValue = currency
    ? new Intl.NumberFormat(currency.locale, {
        style: "currency",
        currency: currency.currency,
      }).format(value)
    : value;

  return (
    <div className="bg-slate-700 shadow-md rounded-2xl w-64 border border-gray-200">
      <div className="px-4">
        <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
        <span className="text-sm text-gray-500">{type}</span>
      </div>

      <div className="bg-white p-4 m-4 rounded-2xl text-center">
        <p className="text-2xl font-bold text-gray-900">{formattedValue}</p>
      </div>
    </div>
  );
};

export default CardWrapper;
