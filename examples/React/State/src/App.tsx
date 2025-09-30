import './App.css'
import * as React from "react";

interface AppProperties {
    name?: string
}

class AppState { // (1)!
    count: number = 0 // (2)!
}

class App extends React.Component<AppProperties, AppState> { // (3)!

    constructor(props: AppProperties) { // (4)!
        super(props); // (5)!
        this.state = new AppState(); // (6)!
    }

    private increment() { // (7)!
        this.setState({ // (8)!
            count: this.state.count + 1
        });
    }

    render() { // (9)!
        return (<div>
            <h1>Hello {this.props.name || "Stranger"}!</h1>
            <button
                onClick={this.increment.bind(this) /* (10)! */}
                >You clicked this {this.state.count /* (11)! */} times
            </button>
        </div>);
    }
}

export default App