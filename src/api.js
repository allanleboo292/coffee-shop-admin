const Base = " http://localhost:3001";

export async function request(path, method = "Get", body){
    const res = await fetch (Base + path ,{
        method,
        headers: {
            "Content-Type": "application/json",
        },
        body: body && JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    return res.json();
}