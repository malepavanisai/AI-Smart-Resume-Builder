
import { useState } from "react";
import jsPDF from "jspdf";
import { improveResume } from "./gemini";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState("");
  const [projects, setProjects] = useState("");
  const [experience, setExperience] = useState("");
  const [certifications, setCertifications] = useState("");
  const [aiSuggestion, setAiSuggestion] = useState("");

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text(name, 20, 20);
    doc.text(email, 20, 30);
    doc.text(phone, 20, 40);
    doc.text(education, 20, 50);

    doc.text("Skills:", 20, 70);
    doc.text(skills, 20, 80);

    doc.text("Projects:", 20, 100);
    doc.text(projects, 20, 110);

    doc.text("Experience:", 20, 130);
    doc.text(experience, 20, 140);

    doc.text("Certifications:", 20, 160);
    doc.text(certifications, 20, 170);

    doc.save("resume.pdf");
  };
  const getAISuggestion = async () => {
    try {
      const text = `
  Skills: ${skills}
  Projects: ${projects}
  Experience: ${experience}
  `;
  
      const response = await improveResume(text);
  
      console.log("Response:", response);
  
      setAiSuggestion(response);
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8">
        AI Resume Builder
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">
            Resume Details
          </h2>

          <input
            className="border p-2 w-full mb-3"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-3"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-3"
            placeholder="Education"
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mt-3"
            rows="4"
            placeholder="Skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mt-3"
            rows="3"
            placeholder="Projects"
            value={projects}
            onChange={(e) => setProjects(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mt-3"
            rows="3"
            placeholder="Experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mt-3"
            rows="3"
            placeholder="Certifications"
            value={certifications}
            onChange={(e) => setCertifications(e.target.value)}
          />
          <div className="mt-4 flex gap-3">
  <button
    onClick={downloadPDF}
    className="bg-green-600 text-white px-4 py-2 rounded"
  >
    Download PDF
  </button>

  <button
    onClick={getAISuggestion}
    className="bg-blue-600 text-white px-4 py-2 rounded"
  >
    Improve with AI
  </button>
</div>
          
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">
            Resume Preview
          </h2>

          <h1 className="text-3xl font-bold">{name}</h1>

          <p>{email}</p>
          <p>{phone}</p>

          <hr className="my-4" />

          <h3 className="font-bold">Education</h3>
          <p>{education}</p>

          <h3 className="font-bold mt-4">Skills</h3>
          <p>{skills}</p>

          <h3 className="font-bold mt-4">Projects</h3>
          <p>{projects}</p>

          <h3 className="font-bold mt-4">Experience</h3>
          <p>{experience}</p>

          <h3 className="font-bold mt-4">Certifications</h3>
          <p>{certifications}</p>

          <h3 className="font-bold mt-4">AI Suggestions</h3>
          <div className="bg-yellow-100 p-4 rounded mt-2 whitespace-pre-wrap">
  {aiSuggestion}
</div>
          
        </div>

      </div>
    </div>
  );
}

export default App;

