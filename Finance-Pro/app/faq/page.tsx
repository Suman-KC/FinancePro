export default function FAQPage() {
  const faqs = [
    {
      question: "What is FinancePro?",
      answer:
        "FinancePro is a personal finance management platform that helps you track expenses, manage savings, and monitor investments in one place.",
    },
    {
      question: "Is FinancePro free to use?",
      answer:
        "Yes, FinancePro is currently free to use for personal finance tracking and analysis.",
    },
    {
      question: "Is my financial data secure?",
      answer:
        "Yes. FinancePro follows best practices to keep your data private and secure. Only you can access your financial information.",
    },
    {
      question: "Can I track investments and expenses together?",
      answer:
        "Absolutely. FinancePro allows you to track expenses, income, and investments all from a single dashboard.",
    },
    {
      question: "Can I access FinancePro on mobile devices?",
      answer:
        "Yes. FinancePro is fully responsive and works smoothly on desktops, tablets, and mobile devices.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-10">
          Frequently Asked Questions
        </h1>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm"
            >
              <h2 className="text-lg font-semibold text-blue-900 mb-2">
                {faq.question}
              </h2>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
