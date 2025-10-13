import './App.css'
import * as React from "react";

interface AppProperties {
    name?: string
}

type User = { // (1)!
    id: number,
    name: string,
    username: string,
    email: string,
    address: {
        street: string,
        suite: string,
        city: string,
        zipcode: string,
        geo: {
            lat: string,
            lng: string
        }
    },
    phone: string,
    website: string,
    company: {
        name: string,
        catchPhrase: string,
        bs: string
    }
}

class AppState {
    count: number = 0
    users: User[] = [] // (2)!
}

class App extends React.Component<AppProperties, AppState> {

    constructor(props: AppProperties) {
        super(props);
        this.state = new AppState();
    }

    componentDidMount() { // (3)!
        fetch('https://jsonplaceholder.typicode.com/users') // (4)!
            .then((res: Response): Promise<any> => res.json()) // (5)!
            .then((users: User[]): void => this.setState({users: users}))  // (6)!
            .catch((error: Error): void => { // (7)!
                console.error('Error fetching users:', error);
            });
    }

    componentWillUnmount() { // (8)!
        console.log('componentWillUnmount() called');
    }

    shouldComponentUpdate(nextProps: Readonly<AppProperties>, nextState: Readonly<AppState>, nextContext: any): boolean { // (9)!
        console.log('shouldComponentUpdate() called');
        return true;
    }

    componentDidUpdate(prevProps: Readonly<AppProperties>, prevState: Readonly<AppState>, snapshot?: any) { // (10)!
        console.log('componentDidUpdate() called');
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) { // (11)!
        console.error('Error caught in componentDidCatch:', error, errorInfo);
    }

    private increment() {
        this.setState({
            count: this.state.count + 1
        });
    }

    private renderUsers() { // (12)!
        return (
            <ul>
                {this.state.users.map((user: User) => ( // (13)!
                    <li key={user.id}>
                        <span className="name">{user.name}</span>: <a className="email" href={"mailto:" + user.email}>{user.email}</a>
                    </li>
                ))}
            </ul>
        );
    }

    render() {
        return (<div>
            <h1>Hello {this.props.name || "Stranger"}!</h1>
            <button
                onClick={this.increment.bind(this)}
                >You clicked this {this.state.count} times
            </button>
            <h2>Users from JSONPlaceholder:</h2>
            {this.renderUsers() /* (14)! */ }
        </div>);
    }
}

export default App