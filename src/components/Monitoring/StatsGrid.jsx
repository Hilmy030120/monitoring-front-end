export default function StatsGrid() {
  const stats = [
    {
      title: "Unique Visitors",
      value: "24.7K",
      change: "+20%",
      changeType: "up",
      subtext: "Vs last month",
    },
    {
      title: "Total Pageviews",
      value: "55.9K",
      change: "+4%",
      changeType: "up",
      subtext: "Vs last month",
    },
    {
      title: "Bounce Rate",
      value: "54%",
      change: "-1.59%",
      changeType: "down",
      subtext: "Vs last month",
    },
    {
      title: "Visit Duration",
      value: "2m 56s",
      change: "+7%",
      changeType: "up",
      subtext: "Vs last month",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
        >
          <p className="text-gray-500 text-sm">{stat.title}</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</h2>
          <div className="flex items-center gap-2 mt-2">
            <span
              className={`text-sm font-medium ${
                stat.changeType === "up" ? "text-green-500" : "text-red-500"
              }`}
            >
              {stat.change}
            </span>
            <span className="text-xs text-gray-400">{stat.subtext}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
