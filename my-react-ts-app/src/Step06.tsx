// Step05.tsx
import { useState } from "react";
import Step06_Item from "./Step06_Item.tsx";

function Step06() {
    const [tasks, setTasks] = useState<string[]>(["공부", "운동"]);
    return (
        <div>
            <h2>할일 목록</h2>
            <ul>
                {
                    tasks.map((t, i) => (
                        <Step06_Item key={i} text={t} />
                    ))
                }
            </ul>
        </div>
    )
}

export default Step06;