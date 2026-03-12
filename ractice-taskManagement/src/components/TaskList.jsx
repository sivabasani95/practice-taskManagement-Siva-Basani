import { Link } from "react-router-dom";
function TaskList() {
    const tasks = [
        { id: 1, title: "Complete React Assignment", description: "Finish task management app" },
        { id: 2, title: "Study React Router", description: "Learn dynamic routes and useParams" },
        { id: 3, title: "Practice Coding", description: "Work on React exercises" }
    ];
    return (
        <div>
            <h1>Task List</h1>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <Link to={`/task/${task.id}`}>{task.title}</Link>
                    </li>
                ))}
            </ul>
        </div>

    );
}
export default TaskList;