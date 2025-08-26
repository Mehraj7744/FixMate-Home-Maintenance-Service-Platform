function RatingAndProcess({ rating, process }) {
  return (
    <>
      {/* How It Works Section */}
      <div className="py-12 bg-lime-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Process</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              How FixMate works
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Simple steps to get your home repairs done.
            </p>
          </div>

          <div className="mt-10">
            <ol className="booking-steps space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              <li className="flex items-start">
                <div className="flex flex-col">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Book a service</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Select your service, choose a time that works for you, and provide details about the
                    job.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex flex-col">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Get matched</h3>
                  <p className="mt-2 text-base text-gray-500">
                    We'll match you with a verified technician based on your needs and schedule.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex flex-col">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Job completion</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Your technician arrives on time, completes the job, and you pay securely through the
                    app.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-12 bg-cyan-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Testimonials</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              What our customers say
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Testimonial 1 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img className="h-10 w-10 rounded-full"
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt="Saniya Shaikh" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Saniya Shaikh</h3>
                    <div className="flex text-yellow-400 mt-1">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-base text-gray-600">
                    "The plumber arrived right on time and fixed my leaky faucet in no time. The whole
                    process was so easy and the technician was very professional."
                  </p>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img className="h-10 w-10 rounded-full"
                      src="https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt="Michael Chen" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Rahul Sarda</h3>
                    <div className="flex text-yellow-400 mt-1">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-base text-gray-600">
                    "I needed an electrician urgently when my circuit breaker kept tripping. FixMate
                    connected me with someone who came within 2 hours and solved the problem."
                  </p>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img className="h-10 w-10 rounded-full"
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt="David Rodriguez" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Ejas Shaikh</h3>
                    <div className="flex text-yellow-400 mt-1">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star-half-alt"></i>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-base text-gray-600">
                    "The carpenter did an amazing job building custom shelves for my home office. The
                    quality is excellent and the price was very reasonable."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
} export default RatingAndProcess;