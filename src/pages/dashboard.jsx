import { Link } from "react-router-dom";
import {
  Search,
  Activity,
  Heart,
  History,
  Globe,
  Server,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="container">

      <div
        style={{
          textAlign: "center",
          padding: "70px 20px",
        }}
      >
        <h1
          style={{
            fontSize: "64px",
            fontWeight: "800",
            marginBottom: "20px",
          }}
        >
          HTTP Status Explorer 🚀
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#94A3B8",
            maxWidth: "750px",
            margin: "auto",
            lineHeight: "35px",
          }}
        >
          Learn HTTP Status Codes, Test REST APIs, Save Favorites
          and Understand Network Responses Like a Professional Developer.
        </p>

        <div
          style={{
            marginTop: "45px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <Link to="/explorer">
            <button>
              Explore Codes
            </button>
          </Link>

          <Link to="/tester">
            <button
              style={{
                background: "#1E293B",
              }}
            >
              Test API
            </button>
          </Link>
        </div>
      </div>

      {/* Stats */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
          marginTop: "60px",
        }}
      >
        {[
          {
            title: "Status Codes",
            value: "63",
            icon: <Server size={35} />,
          },
          {
            title: "Categories",
            value: "5",
            icon: <Search size={35} />,
          },
          {
            title: "API Testing",
            value: "Live",
            icon: <Activity size={35} />,
          },
        ].map((card) => (
          <div
            key={card.title}
            className="card"
            style={{
              textAlign: "center",
            }}
          >
            <div
              style={{
                marginBottom: "15px",
                color: "#3B82F6",
              }}
            >
              {card.icon}
            </div>

            <h1
              style={{
                fontSize: "42px",
              }}
            >
              {card.value}
            </h1>

            <p
              style={{
                color: "#94A3B8",
                marginTop: "10px",
              }}
            >
              {card.title}
            </p>
          </div>
        ))}
      </div>

      {/* Features */}

      <h2
        style={{
          marginTop: "80px",
          marginBottom: "30px",
        }}
      >
        Features
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
        }}
      >
        {[
          {
            icon: <Search size={35} />,
            title: "Status Explorer",
            text: "Browse all HTTP status codes with explanations.",
          },
          {
            icon: <Activity size={35} />,
            title: "API Tester",
            text: "Send real requests and inspect responses.",
          },
          {
            icon: <Heart size={35} />,
            title: "Favorites",
            text: "Save frequently used HTTP status codes.",
          },
          {
            icon: <History size={35} />,
            title: "History",
            text: "Review your previous API requests.",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="card"
          >
            <div
              style={{
                color: "#3B82F6",
                marginBottom: "15px",
              }}
            >
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p
              style={{
                color: "#94A3B8",
                marginTop: "10px",
                lineHeight: "28px",
              }}
            >
              {feature.text}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;