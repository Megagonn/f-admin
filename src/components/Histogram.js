import React, { useState, useEffect } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const TabbedHistogramWithAPI = () => {
  // State for the active tab and chart data
  const [activeTab, setActiveTab] = useState("daily");
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(false);

  // Fetch data when the active tab changes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        // Replace this URL with your actual API endpoint
        const response = await fetch(
          `https://api.example.com/data?type=${activeTab}`
        );
        const data = await response.json();

        // Process the server response
        const labels = Object.keys(data);
        const values = labels.map((key) => data[key].revenue); // Assuming "revenue" is the key for the dataset

        // Update chart data
        setChartData({
          labels,
          datasets: [
            {
              label: `${
                activeTab.charAt(0).toUpperCase() + activeTab.slice(1)
              } Revenue`,
              data: values,
              backgroundColor: "rgba(75, 192, 192, 0.4)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  useEffect(() => {
    const storedAdminEmail = localStorage.getItem("adminEmail");
    const fetchFinanceRep = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "https://9jadelivery.com/femaletechMobile/public/api/adminFinanceRep",
          {
            params: {
              id: storedAdminEmail,
              filter: activeTab,
            },
          }
        );
        const data = response.data;
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchFinanceRep();
  }, [activeTab]);

  return (
    <div>
      <h2>Dynamic Tabbed Histogram</h2>

      {/* Tabs */}
      <div style={{ marginBottom: "20px" }}>
        {["day", "week", "month", "year"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              margin: "0 10px",
              padding: "10px 20px",
              backgroundColor: activeTab === tab ? "#007bff" : "#f0f0f0",
              color: activeTab === tab ? "#fff" : "#000",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Bar Chart */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <Bar
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: { position: "top" },
              title: {
                display: true,
                text: `${
                  activeTab.charAt(0).toUpperCase() + activeTab.slice(1)
                } Revenue Chart`,
              },
            },
          }}
        />
      )}
    </div>
  );
};

export default TabbedHistogramWithAPI;
