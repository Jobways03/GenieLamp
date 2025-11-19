import worldMap from "../assets/images/word-map.png";

export default function Numbers() {
  return (
    <div className="container-fluid gtco-numbers-block">
      <div className="container" style={{paddingTop:"90px"}}>
       
        <div className="row text-center">
          <div className="col-6 col-md-3 mb-4">
            <div className="numbers-card">
              <h5>125</h5>
              <p>Active Projects</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="numbers-card">
              <h5>200</h5>
              <p>Business Growth</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="numbers-card">
              <h5>530</h5>
              <p>Completed Projects</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="numbers-card">
              <h5>941</h5>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
