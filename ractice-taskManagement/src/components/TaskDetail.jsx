import { useParams } from "react-router-dom";
function TaskDetail() {
    const { id } =useParams();
     const tasks = [
    { id: 1, title: "Complete React Assignment", description: "Finish task management app" },
    { id: 2, title: "Study React Router", description: "Learn dynamic routes and useParams" },
    { id: 3, title: "Practice Coding", description: "Work on React exercises" }
  ];
  const task = tasks.find((t) => t.id === parseInt(id));
if (!task) {
    return <h2>Task not found</h2>;
}
return (
<div>
    <h2>{task.title}</h2>
    <p>{task.description}</p>
</div>
);
}
export default TaskDetail;