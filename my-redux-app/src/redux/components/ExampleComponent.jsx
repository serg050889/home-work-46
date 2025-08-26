import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../asyncActions/fetchData.js";

export default function ExampleComponent() {
    const { users, loading, error } = useSelector((state) => state.example);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    if (loading) return <p>⏳ Завантаження...</p>;
    if (error) return <p style={{ color: "red" }}>❌ {error}</p>;

    return (
        <div>
            <h2>👥 Список користувачів</h2>
            {users.length === 0 ? (
                <p>Немає даних</p>
            ) : (
                <ul>
                    {users.map((user) => (
                        <li key={user.id}>
                            <strong>{user.name}</strong> — {user.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}