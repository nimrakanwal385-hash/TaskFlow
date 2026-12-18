
import Header from "../components/Header";

function About() {
  return (
    <div className="dashboard-container">
      <Header title="About TaskFlow" subtitle="Learn more about our application." />

      <div className="content-card">
        <h2>Welcome to TaskFlow</h2>
        <p>
          TaskFlow is a simple and effective task management system
          designed to help users organize their daily activities.
        </p>

        <h3>Our Features</h3>
        <ul>
          <li>Create and manage tasks.</li>
          <li>Set task priorities.</li>
          <li>Track pending and completed tasks.</li>
          <li>Search and filter tasks.</li>
          <li>Save tasks in local browser storage.</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
