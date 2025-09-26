 const parent  = React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},[React.createElement("h1",{},"Hello world"),React.createElement("h2",{}," world")]
 )
 )
 console.log(parent)

 const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(parent);