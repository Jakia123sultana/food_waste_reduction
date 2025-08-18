import { FaQuestionCircle } from "react-icons/fa";

export default function Collaps() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="font-extrabold text-4xl text-black text-center flex items-center justify-center gap-3 mb-12">
          <FaQuestionCircle className="text-black text-4xl" />
          Frequently Asked Questions
        </h1>

        {/* FAQ Accordion */}
        <div className="space-y-5">
          {[
            {
              question: "How can I request to become a Charity?",
              answer: "You can request by filling out the Charity Role Request form and paying a one-time $25 fee via Stripe. Your request will be reviewed by the Admin."
            },
            {
              question: "Can restaurants update or delete their food donations?",
              answer: "Yes, restaurants can manage their donations via the Restaurant Dashboard, including updating or deleting posts before they are verified or rejected by Admin."
            },
            {
              question: "How is my personal information protected?",
              answer: "We use secure authentication with Firebase and store sensitive data safely. Your information will never be shared without your consent."
            },
            {
              question: "How do I report inappropriate or bad donation listings?",
              answer: "Reporting feature is coming soon! You will be able to report suspicious donations directly from the Donation Details page."
            }
          ].map((faq, index) => (
            <div
              key={index}
              className="collapse collapse-arrow bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-semibold text-black">
                {faq.question}
              </div>
              <div className="collapse-content text-gray-700 text-sm">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
