import './App.css' // (1)!
import * as React from "react"; // (2)!

class App extends React.Component<any, any> { // (3)!

    render() { // (4)!
        return (<h1>Hello World!</h1>);
    }
}

export default App; // (5)!