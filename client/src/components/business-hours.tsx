const businessHours = [
  {
    day: "Sun",
    hours: "10:00 AM - 7:00 PM",
    note: "Special Appointment Walk-in Welcome",
    isOpen: true,
  },
  {
    day: "Mon",
    hours: "10:00 AM - 7:00 PM",
    note: "Appointment Walk-in Welcome",
    isOpen: true,
  },
  {
    day: "Tue",
    hours: "Closed",
    note: "Safety Day",
    isOpen: false,
  },
  {
    day: "Wed",
    hours: "10:00 AM - 7:00 PM",
    note: "Appointment Walk-in Welcome",
    isOpen: true,
  },
  {
    day: "Thu",
    hours: "10:00 AM - 7:00 PM",
    note: "Appointment Walk-in Welcome",
    isOpen: true,
  },
  {
    day: "Fri",
    hours: "10:00 AM - 7:00 PM",
    note: "Special Appointment Walk-in Welcome",
    isOpen: true,
  },
  {
    day: "Sat",
    hours: "10:00 AM - 7:00 PM",
    note: "Special Appointment Walk-in Welcome",
    isOpen: true,
  },
];

export default function BusinessHours() {
  return (
    <section id="hours" className="py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Business Hours
          </h2>
          <p className="text-xl text-gray-200">
            Visit us during our convenient operating hours
          </p>
        </div>

        {/* Desktop Hours Grid */}
        <div className="hidden md:grid md:grid-cols-7 gap-4 mb-8">
          {businessHours.map((day, index) => (
            <div
              key={index}
              className={`rounded-xl p-6 text-center text-white border ${
                day.isOpen
                  ? "bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20"
                  : "bg-red-500 bg-opacity-20 backdrop-blur-sm border-red-400 border-opacity-50"
              }`}
            >
              <h3
                className={`font-semibold text-lg mb-4 ${
                  day.isOpen ? "text-secondary" : "text-red-300"
                }`}
              >
                {day.day}
              </h3>
              {day.isOpen ? (
                <div className="space-y-2">
                  <p className="text-sm">10:00 AM</p>
                  <p className="text-xs text-gray-300">to</p>
                  <p className="text-sm">7:00 PM</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-red-300">Closed</p>
                </div>
              )}
              <p className="text-xs text-gray-300 mt-4">{day.note}</p>
            </div>
          ))}
        </div>

        {/* Mobile Hours List */}
        <div className="md:hidden space-y-4">
          {businessHours.map((day, index) => (
            <div
              key={index}
              className={`rounded-xl p-4 text-white border ${
                day.isOpen
                  ? "bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20"
                  : "bg-red-500 bg-opacity-20 backdrop-blur-sm border-red-400 border-opacity-50"
              }`}
            >
              <div className="flex justify-between items-center">
                <span
                  className={`font-semibold ${
                    day.isOpen ? "text-secondary" : "text-red-300"
                  }`}
                >
                  {day.day}day
                </span>
                <span
                  className={`text-sm ${day.isOpen ? "text-white" : "text-red-300"}`}
                >
                  {day.hours}
                </span>
              </div>
              <p className="text-xs text-gray-300 mt-2">{day.note}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-white border border-white border-opacity-20 inline-block">
            <p className="text-lg font-semibold mb-2">Appointment Only</p>
            <p className="text-sm text-gray-300">
              Sunday, Monday, Wednesday, Thursday, Friday, Saturday (10:00 am -
              7:00 pm)
            </p>
            <p className="text-sm text-gray-300 mt-2">
              Due to safety reasons, We have a separate space for kids Mundan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
