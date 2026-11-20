const data = {
    name: "aman",
    age: 32,
    isAdmin: false,
    theme: "dark",
};

const User = () => {
    return <h2>Romesh Khana</h2>;
};

const Name = () => {
    return (
        <>
            <h1>Name: {data.name}</h1>
            <h2>Age: {data.age}</h2>
            <h3>Admin: {String(data.isAdmin)}</h3>
            <h4>Theme: {data.theme}</h4>
        </>
    );
};

const Book = () => {
    return <p>Let us</p>;
};

function App() {
    return (
        <>
            <h1>Welcome the</h1>
            <User />
            <Book />
            <Name />
        </>
    );
}

export default App;