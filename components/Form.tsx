import { useState, useEffect } from "react"

export const Form = () => {
  const [name, setName] = useState<string | "">("")
  const [ forms, setForms] = useState<string[]>([])

  console.log(name)

   // fetch all forms from backend
  const fetchForms = async () => {
    const res = await fetch("http://localhost:9000/api/forms");
    const data = await res.json();
    setForms(data); // backend returns an array of strings
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const submitForm = async (e:  React.FormEvent) => {
      e.preventDefault();
    const res = await fetch("http://localhost:9000/api/forms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
     if (res.ok) {
    await fetchForms();   // ✅ refresh list
    setName("");          // clear input
    }
  }

  return (
    <>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Add Name" />
      <button onClick={submitForm}>Submit</button>
      <div>
        {forms.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </>
  )
}