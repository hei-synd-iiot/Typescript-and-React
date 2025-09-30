import './App.css'
import * as React from "react";

interface AppProperties { // (1)!
    name?: string // (2)!
}

class App extends React.Component<AppProperties, any> { // (3)!

    render() { // (4)!
        return (<h1>Hello {this.props.name || "Stranger"}!</h1>);
    }
}

export default App