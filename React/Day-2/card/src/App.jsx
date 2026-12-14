
import Card from "./components/Cards";

function App() {
    return (
        <div className="flex flex-col gap-4 p-5">

            <Card title="Student Details">
                <p>Name: Sona</p>
                <p>Course: Front-End Development</p>
            </Card>

            <Card title="Class Timing">
                <p>12 PM to 2 PM</p>
            </Card>

        </div>
    );
}

export default App;
