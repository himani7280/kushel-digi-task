import {
  FaFileAlt,
  FaSearch,
  FaDraftingCompass,
  FaCode,
  FaClipboardCheck,
  FaPhoneAlt,
} from "react-icons/fa";

const steps = [
  {
    title: "We Get Your Requirements",
    step: "Step 01",
    descPosition: "top",
    color: "#0b2c4d",
    icon: <FaFileAlt size={40} />,
  },
  {
    title: "Market Research & Feasibility Analysis",
    step: "Step 02",
    descPosition: "bottom",
    color: "#f59e0b",
    icon: <FaSearch size={40} />,
  },
  {
    title: "Designing & Get Conformation",
    step: "Step 03",
    descPosition: "top",
    color: "#ff5a00",
    icon: <FaDraftingCompass size={40} />,
  },
  {
    title: "Coding & Development",
    step: "Step 04",
    descPosition: "bottom",
    color: "#0f766e",
    icon: <FaCode size={40} />,
  },
  {
    title: "Testing & Maintenance",
    step: "Step 05",
    descPosition: "top",
    color: "#1d4ed8",
    icon: <FaClipboardCheck size={40} />,
  },
];

export default function WorkingProcess() {
  return (
    <div className=" min-h-screen py-16 px-6 overflow-x-hidden">
           <h1 className="text-center text-5xl tracking-[10px] font-semibold text-gray-600 mb-20">
        OUR WORKING PROCESS
      </h1>

         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        {steps.map((item, index) => (
          <div key={index} className="relative flex flex-col items-center">
            
                      {item.descPosition === "top" && (
              <>
                <p className="text-lg text-gray-700 text-center mb-2">
                  {item.title}
                </p>
                <h3
                  className="text-2xl font-bold mb-4"
                  style={{ color: item.color }}
                >
                  {item.step}
                </h3>
                <div
                  className="w-[2px] h-10"
                  style={{ background: item.color }}
                />
                <div
                  className="w-3 h-3 rounded-full mb-4"
                  style={{ background: item.color }}
                />
              </>
            )}

                      <div className="relative flex items-center justify-center mb-6">
              
                          <div
                className="absolute w-52 h-52 rounded-full border-4 border-dashed opacity-60 animate-spin"
                style={{ borderColor: item.color }}
              ></div>

              <div
                className="absolute w-44 h-44 rounded-full border-4 border-dashed opacity-40 animate-spin"
                style={{
                  borderColor: item.color,
                  animationDirection: "reverse",
                  animationDuration: "6s",
                }}
              ></div>

              <div className="absolute w-36 h-36 bg-white rounded-full shadow-inner"></div>

              <div
                className="relative w-32 h-32 rounded-full flex items-center justify-center text-white shadow-xl"
                style={{ background: item.color }}
              >
                {item.icon}
              </div>
            </div>

         
            {item.descPosition === "bottom" && (
              <>
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: item.color }}
                />
                <div
                  className="w-[2px] h-10 mb-4"
                  style={{ background: item.color }}
                />

                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ color: item.color }}
                >
                  {item.step}
                </h3>

                <p className="text-lg text-gray-700 text-center">
                  {item.title}
                </p>
              </>
            )}
          </div>
        ))}
      </div>


      <div className="flex justify-center gap-6 mt-20 flex-wrap">
        <button className="px-12 py-4 bg-[#2e3b55] text-white rounded-md text-lg shadow-lg">
          QUICK ENQUIRY
        </button>

        <button className="px-12 py-4 bg-[#4f83c3] text-white rounded-md text-lg shadow-lg flex items-center gap-3">
          <FaPhoneAlt />
          9045301702
        </button>
      </div>
    </div>
  );
}