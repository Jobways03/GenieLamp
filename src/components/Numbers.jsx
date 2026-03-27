export default function Numbers() {
  const stats = [
    { value: "125+", label: "Active Projects" },
    { value: "200%", label: "Business Growth" },
    { value: "530+", label: "Completed Projects" },
    { value: "941+", label: "Happy Clients" },
  ];

  return (
    <div className="container-fluid gtco-numbers-block">
      <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "10px" }}>
        <div className="text-center mb-4">
          <h2 className="numbers-section-title">Our Impact in Numbers</h2>
          <p className="numbers-section-subtitle">
            Delivering results that speak for themselves
          </p>
        </div>

        <div className="row text-center">
          {stats.map((stat, index) => (
            <div className="col-6 col-md-3 mb-4" key={index}>
              <div className="numbers-card">
                <h5>{stat.value}</h5>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
