import React from "react";
import ReactDOM from "react-dom/client"

//React Element
const heading =(<h1 className="Hi" style={{color:"red"}}>React Element</h1>)


const Title=()=>{
    return <h1>This is Title Component</h1>
}

//Component composition and Functional Component 
const FunctionalComponent=()=>(
    <div>
        <Title/>
        {heading}
    <h1>This is Functional Component</h1>
    </div>
)

//root
const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(heading)
root.render(<FunctionalComponent/>)