import {useEffect, useState} from "react";
import {request } from "../api";

function Home() {
    const [store, setStore] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        request ("/store_info")
        .then ((data) => setStore(data[0]))
        .catch(() => setError("Failed to load store details"));
    },[]);

    if (!store) return <main className = "hero">{error || "Loading..."}</main>

    return (
        <main className = "hero">
            <h1>{store.name}</h1>
            <p>{store.description}</p>
        </main>
    )
}
export default Home;