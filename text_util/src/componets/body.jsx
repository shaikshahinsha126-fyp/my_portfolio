import React,{useState}from 'react'


const Body = () => {
  const [text, setText] = useState("")
  const uCase = text.toUpperCase()
  const lCase = text.toLowerCase()
  const count = text.length
  const reverse = text.split("").reverse().join("")
  const handleUppercase = () => {
    setText(uCase)
  }
  const handleLowercase = () => {
    setText(lCase)
  }
  const handleClear = () => {
    setText("")
  }
  const handleCount = () => {
    setText(count)
  }
  const handleReverse = () => {
    setText(reverse)
  }

  return (
    
    <div>
      <textarea placeholder="Enter your text here" value={text} onChange={(e)=>setText(e.target.value)} />
        <h1>the value is {text}</h1>
        <h2>the length of the text is {count}</h2>
        
      <button type="button" class="btn-solid theme-primary" onClick={handleUppercase}>on click uppercase</button>
      <button type="button" class="btn-subtle theme-accent" onClick={handleLowercase}>Lowercase</button>
      <button type="button" class="btn-solid theme-success" onClick={handleClear}>clear</button>
      <button type="button" class="btn-solid theme-danger" onClick={handleCount}>count</button>
      <button type="button" class="btn-solid theme-warning" onClick={handleReverse}>Reverse</button>

    </div>
  )
}

export default Body
