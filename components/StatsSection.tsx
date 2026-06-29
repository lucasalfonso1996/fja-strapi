const STATS = [
  { value: "+100", label: "Profesionales" },
  { value: "1998", label: "Año de fundación" },
  { value: "13", label: "Países" },
  { value: "4", label: "Mercados" },
];

export default function StatsSection() {
  return (
    <section className="bg-brand py-12">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/30">
          {STATS.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center text-center">
              <span className="font-heading text-4xl font-bold text-white">{value}</span>
              <span className="text-blue-100 text-sm mt-1 font-medium uppercase tracking-wide">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
