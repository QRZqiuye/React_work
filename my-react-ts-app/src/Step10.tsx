import { useState, useEffect } from "react";

type User = {
    id: number;
    name: string;
}

function Step10(){
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        setTimeout(() => {
            setUsers([
                {id:1, name: "Hong"},
                {id:2, name: "Lee"},
                {id:3, name: "Sheng"}
            ]);
        }, 1000);
    },[]);

    return (
        <div>
            <h3>화원 목록</h3>
                {
                    users.length === 0 ? (
                        <p>로딩 중...</p>
                    ) : (
                        <ul>
                        {users.map( (u) => (
                            <li key={u.id}>{u.name}</li>
                        ))}
                        </ul>
                    )
                }
        </div>
    )
}

export default Step10;