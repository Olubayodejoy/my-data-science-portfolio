import heartwise from "../assets/projects/heartwise.jpg";
import novatrust from "../assets/projects/novatrust.jpg";
import customerSupport from "../assets/projects/customer-support-dashboard.jpg";
import salesDashboard from "../assets/projects/sales-dashboard.jpg";
import retailLoyalty from "../assets/projects/retail-loyalty.png";
import logistics from "../assets/projects/logistics-reliability.jpg";


export const projects = [
  {
    id: "heartwise",
    title: "HeartWise — Heart Disease Risk Prediction",
    category: "Machine Learning",
    domain: "Healthcare Analytics",
    image: heartwise,
    description:
      "A machine learning project exploring clinical and demographic indicators to predict heart disease risk and support health risk assessment.",
    tools: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    status: "Completed",
    github: "https://github.com/Olubayodejoy/HeartWise",
    demo: "https://heartwise-main.streamlit.app/",
  },
  {
    id: "novatrust",
    title: "NovaTrust — Loan Eligibility Prediction",
    category: "Machine Learning",
    domain: "Financial Analytics",
    image: novatrust,
    description:
      "A predictive analytics project applying machine learning techniques to assess loan eligibility and support informed lending decisions.",
    tools: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
    status: "Completed",
    github: "https://github.com/Olubayodejoy/NovaTrust",
    demo: "https://loanapp-atelr6id5kfcqb7scmhrr9.streamlit.app/",
  },
  {
    id: "customer-support",
    title: "Customer Support Ticket Tracker",
    category: "Data Analytics",
    domain: "Operational Analytics",
    image: customerSupport,
    description:
      "An interactive Excel dashboard designed to monitor customer support tickets, analyze resolution performance and identify opportunities to improve operational efficiency.",
    tools: ["Excel", "PivotTables", "Slicers", "Data Visualization"],
    status: "Completed",
    github: "https://github.com/Olubayodejoy/Customer-Support-Ticket-Tracker",
  },
  {
    id: "sales-automation",
    title: "Sales Report Automation",
    category: "Data Analytics",
    domain: "Business Intelligence",
    image: salesDashboard,
    description:
      "An automated sales reporting solution that monitors revenue, sales trends, product performance and salesperson performance through an interactive Excel dashboard.",
    tools: ["Excel", "VBA", "PivotTables", "Data Visualization"],
    status: "Completed",
    github: "https://github.com/Olubayodejoy/sales-report-automation",
  },
  {
  id: "retail-promotion-loyalty",
  title: "Retail Promotion Effectiveness & Customer Loyalty Intelligence",
  category: "Data Analytics",
  domain: "Retail & Customer Intelligence",
  image: retailLoyalty,
  description:
    "An end-to-end PostgreSQL analysis of over 39 million records across eight relational tables, investigating promotional performance, coupon redemption, repeat purchasing behavior and customer loyalty.",
  tools: [
    "SQL",
    "PostgreSQL",
    "CTEs",
    "Window Functions",
    "Customer Segmentation",
  ],
  status: "Completed",
  github: "https://github.com/Olubayodejoy/retail-promotion-loyalty-analysis",
},
{
  id: "logistics-reliability",
  title: "Logistics Reliability & Operational Bottleneck Analysis",
  category: "Data Analytics",
  domain: "Logistics & Operations Analytics",
  image: logistics,
  description:
    "A SQL-based analysis of 261,801 parcel pickups, investigating service reliability, pickup timing deviations, regional operational bottlenecks and courier workload to support operational decision-making.",
  tools: [
    "SQL",
    "SQLite",
    "CTEs",
    "Window Functions",
    "Excel",
  ],
  status: "Completed",
  github: "https://github.com/Olubayodejoy/logistics-reliability-analysis",
},
];