//Learn -->  Conditional Rendering : Means you will render something based on the condition.

let student="Advik"; 

export default function App(){
  return (
    <>
    {
      
    student=="Advik" ?(<h1>{student} is my best student</h1>):
    (<h1>{student} is not my student</h1>)

    }
    </>
  )
}

// Next Topic Conditional Rendering : 