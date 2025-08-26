import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-cyan-50 py-10 px-4 sm:px-6 lg:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Your Trusted <span className="text-blue-600">Home Maintenance</span> Partner
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-700 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Professional, reliable, and affordable solutions to keep your home in perfect condition.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-12 bg-lime-400">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="lg:text-center">
            <h1 className="text-base text-blue-800 font-semibold tracking-wide uppercase">
              Why Choose Us
            </h1>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Quality Service You Can Rely On
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="mt-5 text-lg font-bold text-3xl text-gray-900">Licensed Professionals</p>
              <p className="mt-2 text-sm text-gray-600">
                All our technicians are certified and highly trained.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">Same-Day Service</h3>
              <p className="mt-2 text-sm text-gray-600">
                Fast response times with flexible scheduling options.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">Affordable Pricing</h3>
              <p className="mt-2 text-sm text-gray-600">
                Transparent pricing with no hidden fees.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">100% Satisfaction</h3>
              <p className="mt-2 text-sm text-gray-600">
                Guaranteed service—your satisfaction is our priority.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Services Section */}
      <div className="py-12 bg-cyan-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h1 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
              Our Popular Services
            </h1>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Complete Home Maintenance Solutions
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Service 1 - Plumbing */}
            <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-center text-gray-900">Plumbing Services</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>✓ Leaky faucet repair</li>
                  <li>✓ Pipe installation & repair</li>
                  <li>✓ Water heater services</li>
                  <li>✓ Drain cleaning</li>
                </ul>
              </div>
            </div>

            {/* Service 2 - Electrical */}
            <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-center text-gray-900">Electrical Work</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>✓ Wiring & rewiring</li>
                  <li>✓ Outlet & switch repairs</li>
                  <li>✓ Lighting installation</li>
                  <li>✓ Circuit breaker services</li>
                </ul>
              </div>
            </div>

            {/* Service 3 - HVAC */}
            <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V5a2 2 0 012-2h1a2 2 0 012 2v2m-4 3v5a2 2 0 002 2h3a2 2 0 002-2v-7a2 2 0 00-2-2H6a2 2 0 00-2 2v7a2 2 0 002 2h2" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-center text-gray-900">HVAC Services</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>✓ AC repair & maintenance</li>
                  <li>✓ Heating system services</li>
                  <li>✓ Ventilation solutions</li>
                  <li>✓ Thermostat installation</li>
                </ul>
              </div>
            </div>

            {/* Service 4 - Carpentry */}
            <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-center text-gray-900">Carpentry</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>✓ Custom cabinetry</li>
                  <li>✓ Furniture repair</li>
                  <li>✓ Door/window installation</li>
                  <li>✓ Trim & molding</li>
                </ul>
              </div>
            </div>

            {/* Service 5 - Painting */}
            <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-center text-gray-900">Painting</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>✓ Interior/exterior painting</li>
                  <li>✓ Color consulting</li>
                  <li>✓ Wallpaper removal</li>
                  <li>✓ Drywall repair</li>
                </ul>
              </div>
            </div>

            {/* Service 6 - General Maintenance */}
            <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-center text-gray-900">General Maintenance</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>✓ Gutter cleaning</li>
                  <li>✓ Pressure washing</li>
                  <li>✓ Minor repairs</li>
                  <li>✓ Seasonal maintenance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-700">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Take Care of Your Home?
            </h2>
            <p className="mt-3 text-xl text-blue-200">
              Contact us today for a free estimate and reliable service.
            </p>
            <div className="mt-8">
              <a
                href="/contactus"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-blue-700 bg-white hover:bg-gray-100"
              >
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
