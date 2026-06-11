import { useState, useRef, useEffect } from "react";
import Chart from "chart.js/auto";

function PollDashboard() {
  const [votes, setVotes] = useState({
    React: 0,
    Vue: 0,
    Angular: 0,
  });

  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const vote = (framework) => {
    setVotes((prev) => ({
      ...prev,
      [framework]: prev[framework] + 1,
    }));
  };

  // Create chart once
  useEffect(() => {
    chartInstanceRef.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: Object.keys(votes),
        datasets: [
          {
            label: "Votes",
            data: Object.values(votes),
          },
        ],
      },
    });

   

    return () => {
      chartInstanceRef.current.destroy();
    };
  }, []);

  // Update chart when state changes
  useEffect(() => {
    if (chartInstanceRef.current) {
      chartInstanceRef.current.data.datasets[0].data =
        Object.values(votes);

      chartInstanceRef.current.update();
    }
  }, [votes]);

  return (
    <div style={{ width: "700px", margin: "20px auto" }}>
      <h1>Favorite JavaScript Framework</h1>

      <button onClick={() => vote("React")}>
        Vote React
      </button>

      <button onClick={() => vote("Vue")}>
        Vote Vue
      </button>

      <button onClick={() => vote("Angular")}>
        Vote Angular
      </button>

      <canvas ref={canvasRef}></canvas>
    </div>
  );
}

export default PollDashboard;