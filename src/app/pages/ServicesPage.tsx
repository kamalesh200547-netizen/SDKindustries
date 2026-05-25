import { motion } from "motion/react";
import { Cpu, Settings, Combine, Activity, FlaskConical, Droplet, Cylinder, Thermometer, Radar, Aperture, PaintBucket, Waves, PenTool, Play, Users } from "lucide-react";
import { ROICalculator } from "../components/ROICalculator";

const services = [
  { icon: Cpu, title: "PLC-based Automation", desc: "Advanced programmable logic controller setups for precise factory automation." },
  { icon: Settings, title: "Control Panel Integration", desc: "Custom industrial control panels designed for safety and efficiency." },
  { icon: Combine, title: "Conveyor Systems", desc: "Robust material handling systems for seamless production flow." },
  { icon: Activity, title: "Process Monitoring", desc: "Real-time tracking and data acquisition systems for industrial processes." },
  { icon: FlaskConical, title: "Chemical Processing Lines", desc: "Complete turnkey establishment of chemical treatment facilities." },
  { icon: Droplet, title: "Surface Treatment", desc: "Integration of advanced surface treatment and finishing processes." },
  { icon: Cylinder, title: "Tank & Bath Establishment", desc: "Industrial-grade tank and bath setups for chemical processing." },
  { icon: Thermometer, title: "Heating & Filtration", desc: "Specialized heating and filtration systems for process baths." },
  { icon: Radar, title: "NDT FPI Booths", desc: "Non-destructive testing and Fluorescent Penetrant Inspection booths." },
  { icon: Aperture, title: "Dark Room Setup", desc: "Specialized dark rooms for precision inspection requirements." },
  { icon: PaintBucket, title: "Painting Booths", desc: "Industrial painting booth infrastructure with advanced ventilation." },
  { icon: Waves, title: "Ultrasonic Cleaning", desc: "High-frequency ultrasonic cleaning bath integration." },
  { icon: PenTool, title: "Installation & Commissioning", desc: "End-to-end execution, installation, and system commissioning." },
  { icon: Play, title: "Production Startup", desc: "Expert assistance during initial production runs to ensure stability." },
  { icon: Users, title: "Operator Training", desc: "Comprehensive training and process validation for your workforce." },
];

export function ServicesPage() {
  return (
    <div className="pt-10 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Services</h1>
          <p className="text-lg text-slate-600">
            Comprehensive engineering solutions tailored for industrial excellence. From automation to complete chemical processing lines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-950/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1/2 translate-x-1/2"></div>
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors relative z-10">
                <service.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 relative z-10 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors">{service.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 relative z-10">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator Section */}
        <div className="mt-24">
          <ROICalculator />
        </div>
      </div>
    </div>
  );
}
