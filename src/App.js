import { useState } from "react";

function App(){
  const [skills, setSkills] = useState(["HTML", "CSS"]);
  const [input, setInput] = useState("");

  function addSkill(){
    if (input.trim() === "") return;

    if (skills.includes(input)){
      alert("Skill sudah ada❌");
      return;
    }

    setSkills([...skills, input]);

    setInput("");
  }

  function deleteSkill(indexToDelete){
    setSkills(skills.filter((_, index)=> index !== indexToDelete));
  }

  return(
    
    <div>
      <h1>My Skill</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addSkill();
        }}
      ></input>
      <button onClick={addSkill}>Add</button>
      
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>
            {skill}
            <button onClick={()=> deleteSkill(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>    
  );
}

export default App;