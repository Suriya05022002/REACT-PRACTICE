// Folder name: 01-JSX
// React Practice – Tasks 01
// Beginner
// File name: Profile.jsx

// File path: src/01-JSX/Profile.jsx
// Task: My Personal Profile
// இந்த details display செய்ய வேண்டும்:
// - Name: Suriya
// - Age: 24
// - Qualification: B.E ECE
// - Skills: HTML, CSS, JavaScript, React

function PersonalData() {
  const YourName = "Suriya";
  const YourAge = "24";
  const YourQualification = "B.E ECE";

  return (
    <>
      <h1>Name:{YourName}</h1>      <h1>Age:{YourAge}</h1>
      <h1>Qualification:{YourQualification}</h1>
    </>
  );
}

export default PersonalData;
