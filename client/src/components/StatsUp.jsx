import Aos from "aos";
import { useEffect } from "react";
import CountUp from "react-countup";

export function StatsSection() {
  const stats = [
    { number: 15425, label: "Completed Orders" },
    { number: 8745, label: "Happy Customers" },
    { number: 235, label: "Vehicles Fleet" },
    { number: 15, label: "Years Experience" },
  ];

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="stats bg-green-400 flex items-center justify-center py-10">
      <div className="flex flex-wrap justify-center gap-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="
          bg-white rounded-lg shadow-lg 
          w-[80%] sm:w-72 md:w-56 lg:w-64 
          text-center p-4
        "
            data-aos="fade-up"
          >
            <h2 className="text-green-600 text-3xl font-bold">
              <CountUp end={item.number} duration={2.5} enableScrollSpy />
            </h2>
            <h4 className="mt-2 font-semibold">{item.label}</h4>
            <p className="text-gray-500 text-sm">
              Lorem ipsum adipisicing officia in adipisicing do velit sit tempor
              ea consectetur.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatsSection;
