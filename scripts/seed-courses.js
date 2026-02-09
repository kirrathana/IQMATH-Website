const courses = [
  {
    title: "Data Analytics",
    category: "Analytics",
    description: "Comprehensive data analytics program with hands-on projects",
    topics: [
      "Exploratory Data Analysis (EDA)",
      "Data Visualization (Matplotlib / Seaborn / Plotly)",
      "Statistics for Data Analysis",
      "Excel for Analytics",
      "SQL for Data Handling",
      "Python for Data Analytics (Pandas, NumPy)",
      "Real-world Project Building & Case Studies"
    ]
  },
  {
    title: "Business Analytics",
    category: "Analytics",
    description: "Business-focused analytics and decision making",
    topics: [
      "Descriptive Analytics",
      "Predictive Analytics (basic ML concepts)",
      "Prescriptive Analytics",
      "Business Decision-making Models",
      "Dashboarding & KPI Interpretation"
    ]
  },
  {
    title: "Data Engineering",
    category: "Engineering",
    description: "Build robust data pipelines and infrastructure",
    topics: [
      "ETL Concepts & Pipelines",
      "Data Modeling",
      "Hadoop Ecosystem basics",
      "Apache Spark Fundamentals",
      "Streaming & Batch Pipelines",
      "Data Warehousing Fundamentals"
    ]
  },
  {
    title: "Fullstack Engineering",
    category: "Engineering",
    description: "Complete fullstack development program",
    topics: [
      "Frontend Development (React / Next.js)",
      "Backend Development (Node / Express)",
      "RESTful APIs & Authentication",
      "Databases (SQL/NoSQL)",
      "Deployment & DevOps Basics",
      "Building & Shipping Full Products"
    ]
  }
];

async function seedCourses() {
  try {
    for (const course of courses) {
      const response = await fetch('http://localhost:3000/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(course),
      });
      
      if (response.ok) {
        console.log(`✅ Created course: ${course.title}`);
      } else {
        console.log(`❌ Failed to create course: ${course.title}`);
      }
    }
  } catch (error) {
    console.error('Error seeding courses:', error);
  }
}

seedCourses();
