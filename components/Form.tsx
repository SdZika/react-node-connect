import { useState } from "react"

export const Form = () => {
  const [name, setName] = useState<string | "">("")
  const [ submit, setSubmit] = useState<string[]>([])

  console.log(name)

  const submitForm = () => {
    setSubmit((prev) => [...prev, name])
    setName("")
  }

  return (
    <>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Add Name" />
      <button onClick={submitForm}>Submit</button>
      <div>
        {submit.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </>
  )
}