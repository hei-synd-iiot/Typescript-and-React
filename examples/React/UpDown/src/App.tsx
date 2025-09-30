import './App.css'
import * as React from "react";

class AppState {
    count: number = 0
}

class App extends React.Component<{}, AppState> {

    constructor() {
        super({});
        this.state = new AppState();
    }

    private increment() {
        this.setState({
            count: this.state.count + 1
        });
    }

    private decrement(){
        if (this.state.count === 0) return;
        this.setState({
            count: this.state.count - 1
        });
    }

    render() { // (9)!
        return (<div>
            <h1>{this.state.count}</h1>
            <button onClick={this.increment.bind(this)}>+</button>
            <button onClick={this.decrement.bind(this)}>-</button>
        </div>);
    }
}

export default App