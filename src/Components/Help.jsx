import { useState } from 'react';

const HelpPage = () => {
  const [activeCategory, setActiveCategory] = useState('general');
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (id) => {
    setOpenQuestion(openQuestion === id ? null : id);
  };

  const faqData = {
    general: [
      {
        id: 'gen1',
        question: 'Q. What services does FixMattte offer?',
        answer: 'We provide home repair and maintenance services including plumbing, electrical, appliance repair, HVAC services, carpentry, and general handyman services.'
      },
      {
        id: 'gen2',
        question: 'Q. How do I book a service?',
        answer: 'You can book through our website, mobile app, or by calling our customer service. Select your service, choose a time slot, and confirm your booking.'
      },
      {
        id: 'gen3',
        question: 'Q. What are your operating hours?',
        answer: 'Our customer service is available 24/7. Technician services are typically available from 8:00 AM to 8:00 PM daily, including weekends.'
      },
      {
        id: 'gen4',
        question: 'Q. Do you offer emergency services?',
        answer: 'Yes, we provide 24/7 emergency services for urgent issues like gas leaks, electrical hazards, and major water leaks.'
      },
      {
        id: 'gen5',
        question: 'Q. How quickly can a technician arrive?',
        answer: 'Standard appointments are scheduled within 24-48 hours. For emergencies, we aim to arrive within 2-4 hours depending on your location.'
      }
    ],
    account: [
      {
        id: 'acc1',
        question: 'Q. How do I create an account?',
        answer: 'Click "Sign Up" on our website or app, enter your details, verify your email, and you\'re ready to book services.'
      },
      {
        id: 'acc2',
        question: 'Q. I forgot my password. How can I reset it?',
        answer: 'Click "Forgot Password" on the login page, enter your email, and follow the instructions sent to your inbox.'
      },
      {
        id: 'acc3',
        question: 'Q. Can I book services without an account?',
        answer: 'Yes, but creating an account lets you track service history, save payment methods, and get special offers.'
      },
      {
        id: 'acc4',
        question: 'Q. How do I update my profile information?',
        answer: 'Log in to your account, go to "My Profile", make your changes, and click "Save".'
      },
      {
        id: 'acc5',
        question: 'Q. Is my personal information secure?',
        answer: 'Yes, we use industry-standard encryption and never share your data with third parties without consent.'
      }
    ],
    pricing: [
      {
        id: 'price1',
        question: 'Q. How are service costs calculated?',
        answer: 'Costs include a base service fee plus parts/materials. Complex jobs may have additional labor charges.'
      },
      {
        id: 'price2',
        question: 'Q. Do you offer free estimates?',
        answer: 'Yes, we provide free estimates for most services. Some complex jobs may require a small assessment fee.'
      },
      {
        id: 'price3',
        question: 'Q. What payment methods do you accept?',
        answer: 'We accept all major credit/debit cards, PayPal, bank transfers, and select digital wallets.'
      },
      {
        id: 'price4',
        question: 'Q. Are there any hidden fees?',
        answer: 'No, we provide transparent pricing. You\'ll receive a detailed quote before any work begins.'
      },
      {
        id: 'price5',
        question: 'Q. Do you offer discounts for seniors/military?',
        answer: 'Yes, we offer 10% discounts for seniors (65+), military personnel, and first responders with valid ID.'
      }
    ],
    technicians: [
      {
        id: 'tech1',
        question: 'Q. Are your technicians licensed and insured?',
        answer: 'All our technicians are fully licensed, background-checked, and insured for your protection.'
      },
      {
        id: 'tech2',
        question: 'Q. Can I request a specific technician?',
        answer: 'Yes, if you\'ve had a good experience with a particular technician, you can request them for future services.'
      },
      {
        id: 'tech3',
        question: 'Q. What if I\'m not satisfied with the service?',
        answer: 'We offer a 100% satisfaction guarantee. Contact us within 48 hours and we\'ll make it right.'
      },
      {
        id: 'tech4',
        question: 'Q. Do technicians bring their own tools?',
        answer: 'Yes, our technicians arrive fully equipped with all necessary tools and equipment.'
      },
      {
        id: 'tech5',
        question: 'Q. How are technicians rated and reviewed?',
        answer: 'After each service, customers can rate their experience. We use this feedback to maintain quality standards.'
      }
    ],
    warranties: [
      {
        id: 'war1',
        question: 'Q. Do your services come with a warranty?',
        answer: 'Yes, most services include a 30-day workmanship warranty. Specific parts may have manufacturer warranties.'
      },
      {
        id: 'war2',
        question: 'Q. How do I claim a warranty?',
        answer: 'Contact our support team with your service details and we will assist you with the warranty claim process.'
      },
      {
        id: 'war3',
        question: 'Q. What is not covered under warranty?',
        answer: 'Damage due to misuse, unauthorized repairs, or natural disasters is not covered under our warranty.'
      },
      {
        id: 'war4',
        question: 'Q. Can I extend my warranty?',
        answer: 'Yes, extended warranty options are available for select services. Please ask our team for details.'
      },
      {
        id: 'war5',
        question: 'Q. Is the warranty transferable?',
        answer: 'Warranties are generally non-transferable and apply only to the original customer and service address.'
      }
    ],
    safety: [
      {
        id: 'safe1',
        question: 'Q. What safety measures do your technicians follow?',
        answer: 'Technicians follow strict safety protocols, wear protective gear, and adhere to all local safety regulations.'
      },
      {
        id: 'safe2',
        question: 'Q. Are background checks performed on technicians?',
        answer: 'Yes, all technicians undergo thorough background checks before joining our team.'
      },
      {
        id: 'safe3',
        question: 'Q. How do you ensure COVID-19 safety?',
        answer: 'We follow CDC guidelines, including mask-wearing, sanitization, and social distancing during service visits.'
      },
      {
        id: 'safe4',
        question: 'Q. Can I reschedule if I feel unwell?',
        answer: 'Absolutely. Please contact us to reschedule your appointment at no extra charge if you are unwell.'
      },
      {
        id: 'safe5',
        question: 'Q. What should I do in case of an emergency?',
        answer: 'Call our 24/7 emergency hotline or local emergency services if you are in immediate danger.'
      }
    ],
    commercial: [
      {
        id: 'com1',
        question: 'Q. Do you offer services for commercial properties?',
        answer: 'Yes, we provide repair and maintenance services for offices, retail stores, and other commercial spaces.'
      },
      {
        id: 'com2',
        question: 'Q. Can I get a custom maintenance plan for my business?',
        answer: 'Yes, we offer tailored maintenance plans to suit your business needs. Contact us for a consultation.'
      },
      {
        id: 'com3',
        question: 'Q. Are commercial services priced differently?',
        answer: 'Commercial services may have different pricing based on scale and complexity. We provide detailed quotes.'
      },
      {
        id: 'com4',
        question: 'Q. Do you offer after-hours service for businesses?',
        answer: 'Yes, after-hours and weekend appointments are available for commercial clients.'
      },
      {
        id: 'com5',
        question: 'Q. Can you handle large-scale projects?',
        answer: 'Our team is equipped to manage projects of all sizes, from small repairs to large renovations.'
      }
    ],
    subscriptions: [
      {
        id: 'sub1',
        question: 'Q. What is a FixMate subscription?',
        answer: 'A subscription provides regular maintenance visits, priority booking, and exclusive discounts.'
      },
      {
        id: 'sub2',
        question: 'Q. How do I sign up for a subscription?',
        answer: 'You can subscribe through your account dashboard or by contacting our support team.'
      },
      {
        id: 'sub3',
        question: 'Q. Can I cancel my subscription anytime?',
        answer: 'Yes, subscriptions can be canceled at any time with no penalty. Benefits end at the end of your billing cycle.'
      },
      {
        id: 'sub4',
        question: 'Q. What services are included in the subscription?',
        answer: 'Subscriptions cover routine maintenance, seasonal checkups, and select repairs. See plan details for more.'
      },
      {
        id: 'sub5',
        question: 'Q. Are there family or business subscription plans?',
        answer: 'Yes, we offer multi-property and business plans. Contact us for a custom quote.'
      }
    ],
    cancellations: [
      {
        id: 'can1',
        question: 'Q. How do I cancel a booking?',
        answer: 'Log in to your account, go to "My Bookings", select the appointment, and click "Cancel".'
      },
      {
        id: 'can2',
        question: 'Q. Is there a cancellation fee?',
        answer: 'Cancellations made at least 2 hours before the appointment are free. Late cancellations may incur a fee.'
      },
      {
        id: 'can3',
        question: 'Q. Can I reschedule instead of canceling?',
        answer: 'Yes, you can reschedule your appointment from your account dashboard or by contacting support.'
      },
      {
        id: 'can4',
        question: 'Q. What happens if a technician cancels?',
        answer: 'If we must cancel, we will notify you immediately and help you reschedule at your convenience.'
      },
      {
        id: 'can5',
        question: 'Q. How do I get a refund after cancellation?',
        answer: 'Refunds are processed automatically for eligible cancellations and may take 3-5 business days.'
      }
    ]
  };

  // Add more questions to reach 50+ (sample shows 25, would expand other categories similarly)

  return (
    <div className="min-h-screen bg-cyan-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center md-12">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-3xl sm:tracking-tight lg:text-4xl">
            <span className="text-blue-600">FixMate</span> Help Center
          </h1>
          <p className="mt-4 max-w-l mx-auto text-xl text-gray-600">
            Frequently Asked Questions (FAQs) Regarding Our Services
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Categories Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Categories</h2>
              <nav className="space-y-2">
                {Object.keys(faqData).map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                      activeCategory === category
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="flex-1">
            <div className="bg-white shadow-sm rounded-lg overflow-hidden">
              <div className="p-4 border-b border-gray-600">
                <h2 className="text-2xl font-bold text-gray-900">
                  {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Questions
                </h2>
              </div>
              <div className="divide-y divide-gray-600 ">
                {faqData[activeCategory].map((item) => (
                  <div key={item.id} className="p-3">
                    <button
                      onClick={() => toggleQuestion(item.id)}
                      className="flex justify-between items-center w-full text-left"
                    >
                      <h3 className="text-lg font-medium text-gray-900">{item.question}</h3>
                      <svg
                        className={`h-4 w-4 text-gray-500 transform transition-transform ${
                          openQuestion === item.id ? 'rotate-180' : ''
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    {openQuestion === item.id && (
                      <div className="mt-4 text-gray-600">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Still Need Help Section */}
            <div className="mt-8 bg-indigo-50 rounded-lg p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-lg font-medium text-gray-900">Still need help?</h3>
                  <p className="mt-1 text-gray-600">
                    Can't find the answer you're looking for? Our team is happy to help.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <a
                    href="/contactus"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 no-underline" 
                  >
                    Contact Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
