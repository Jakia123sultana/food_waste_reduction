import { FaQuestionCircle } from "react-icons/fa";

export default function Collaps() {
  return (
    <>
      <div>
        <h1 className="font-bold text-3xl text-yellow-700 text-center flex items-center justify-center gap-2 mt-8">
          <FaQuestionCircle className="text-yellow-700 size-14 mt-4" />
          Frequently Asked Questions
        </h1>

        <div className="container mx-auto space-y-5 mt-16 mb-16 rounded-2xl">
          <div className="collapse collapse-arrow border-yellow-500 border-2">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title text-xl font-medium">
              How can I request to become a Charity?
            </div>
            <div className="collapse-content">
              <p>
                You can request by filling out the Charity Role Request form and paying a one-time $25 fee via Stripe. Your request  will be reviewed by the Admin.
              </p>
            </div>
          </div>
          <div className="collapse collapse-arrow border-yellow-500 border-2">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title text-xl font-medium">
              Can restaurants update or delete their food donations?
            </div>
            <div className="collapse-content">
              <p>
                Yes, restaurants can manage their donations via the Restaurant Dashboard, including updating or deleting posts before they are verified or rejected by Admin.
              </p>
            </div>
          </div>
          <div className="collapse collapse-arrow border-yellow-500 border-2">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title text-xl font-medium">
             How is my  personal information protected?
            </div>
            <div className="collapse-content">
              <p>
                We use secure authentication with Firebase and store sensitive data safely. Your information will never be shared without your consent.
              </p>
            </div>
          </div>
          <div className="collapse collapse-arrow border-yellow-500 border-2">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title text-xl font-medium">
              How do I report inappropriate or bad donation listings?
            </div>
            <div className="collapse-content">
              <p>
                Reporting feature is coming soon! You will be able to report suspicious donations directly from the Donation Details page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
